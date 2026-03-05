import {
  CreateDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export abstract class BaseMixin {
  @PrimaryGeneratedColumn()
  public id: number;

  @CreateDateColumn({ type: 'date' })
  public createdAt: Date;

  @UpdateDateColumn()
  public updatedAt: Date;
}
