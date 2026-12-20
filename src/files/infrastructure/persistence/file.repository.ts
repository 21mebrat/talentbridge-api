import type { File } from "../../domain/file.js";
import { NullableType } from "../../../utils/types/nullable.type.js";
import { User } from "../../../users/domain/user.js";

export type CreateFileData = Omit<
  File,
  'id' | 'createdAt' | 'updatedAt' | 'uploadedBy'
> & {
  uploadedBy: Pick<User, 'id'>;
};

export abstract class FileRepository {
  abstract create(data: CreateFileData): Promise<File>;

  abstract findOne(id: File['id']): Promise<NullableType<File>>;

  abstract findByIds(ids: File['id'][]): Promise<File[]>;

  abstract delete(id: File["id"]): Promise<boolean>
}