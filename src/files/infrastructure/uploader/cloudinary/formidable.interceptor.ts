import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  NestInterceptor,
  PayloadTooLargeException,
  UnprocessableEntityException,
  UnsupportedMediaTypeException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import formidable from 'formidable';
import { mkdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { finalize, Observable } from 'rxjs';

import type { AllConfigType } from '../../../../config/config.type.js';
import type { RequestWithForm } from '../../../../utils/types/request-with-form.type.js';

const UPLOAD_DIR = join(tmpdir(), 'talentbridge-uploads');
const FILE_FIELD = 'file';
const ALLOWED_EXTENSIONS = /\.(jpg|jpeg|png|webp|pdf|doc|docx)$/i;
const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

@Injectable()
export class FormidableInterceptor implements NestInterceptor {
  private readonly logger = new Logger(FormidableInterceptor.name);

  constructor(private readonly configService: ConfigService<AllConfigType>) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<unknown>> {
    const request = context.switchToHttp().getRequest<RequestWithForm>();

    const contentType = request.headers['content-type'] ?? '';
    if (!contentType.toLowerCase().startsWith('multipart/form-data')) {
      throw new UnsupportedMediaTypeException({
        status: HttpStatus.UNSUPPORTED_MEDIA_TYPE,
        errors: { file: 'multipartRequired' },
      });
    }

    await mkdir(UPLOAD_DIR, { recursive: true });

    const maxFileSize = this.configService.getOrThrow('file.maxFileSize', {
      infer: true,
    });

    let rejectedFileType = false;
    const startedFiles: formidable.File[] = [];

    const form = formidable({
      uploadDir: UPLOAD_DIR,
      maxFiles: 1,
      maxFileSize,
      maxTotalFileSize: maxFileSize,
      maxFields: 20,
      maxFieldsSize: 20 * 1024,
      allowEmptyFiles: false,
      minFileSize: 1,
      // A rejected part is never written to disk.
      filter: ({ name, originalFilename, mimetype }) => {
        if (name !== FILE_FIELD) {
          return false;
        }

        const allowed =
          !!originalFilename &&
          ALLOWED_EXTENSIONS.test(originalFilename) &&
          !!mimetype &&
          ALLOWED_MIME_TYPES.includes(mimetype);

        if (!allowed) {
          rejectedFileType = true;
        }

        return allowed;
      },
    });

    form.on('fileBegin', (_formName, file) => {
      startedFiles.push(file);
    });

    try {
      const [fields, files] = await form.parse(request);

      if (rejectedFileType) {
        throw new UnprocessableEntityException({
          status: HttpStatus.UNPROCESSABLE_ENTITY,
          errors: { file: 'cantUploadFileType' },
        });
      }

      request.formFields = fields;
      request.formFiles = files;
    } catch (error) {
      await this.removeTempFiles(startedFiles);
      throw this.toHttpException(error);
    }

    // Temp files are removed after the response, on success and on error.
    return next.handle().pipe(
      finalize(() => {
        void this.removeTempFiles(startedFiles);
      }),
    );
  }

  private toHttpException(error: unknown): unknown {
    if (error instanceof HttpException) {
      return error;
    }

    // Formidable errors carry an internal code and, for limits, an httpCode.
    if (typeof error === 'object' && error !== null && 'internalCode' in error) {
      const httpCode = (error as { httpCode?: number }).httpCode;

      if (httpCode === HttpStatus.PAYLOAD_TOO_LARGE) {
        return new PayloadTooLargeException({
          status: HttpStatus.PAYLOAD_TOO_LARGE,
          errors: { file: 'fileTooLarge' },
        });
      }

      return new BadRequestException({
        status: HttpStatus.BAD_REQUEST,
        errors: { file: 'invalidMultipartRequest' },
      });
    }

    // Anything else is a server problem, not a client mistake.
    return error;
  }

  private async removeTempFiles(files: formidable.File[]): Promise<void> {
    await Promise.all(
      files.map(async (file) => {
        try {
          await rm(file.filepath, { force: true });
        } catch (error) {
          this.logger.warn(
            `Could not remove temp upload ${file.newFilename}: ${
              error instanceof Error ? error.message : String(error)
            }`,
          );
        }
      }),
    );
  }
}