import { Transform } from 'class-transformer';

export class EntityDocumentHelper {
  @Transform(
    ({ value }) => {
      if (value == null) {
        return value;
      }

      return value.toString();
    },
    {
      toPlainOnly: true,
    },
  )
  public _id!: string;
}