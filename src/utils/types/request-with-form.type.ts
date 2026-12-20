import type { Request } from 'express';
import type { Fields, Files } from 'formidable';

export type RequestWithForm = Request & {
  formFields: Fields;
  formFiles: Files;
};