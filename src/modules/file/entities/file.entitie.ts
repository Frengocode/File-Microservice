import { BaseMixin } from 'src/common/database/base.mixin';
import { Column, Entity } from 'typeorm';

@Entity()
export class FileEntitie extends BaseMixin {
  @Column()
  public filename: string;

  @Column()
  public fileUrl: string;
}
