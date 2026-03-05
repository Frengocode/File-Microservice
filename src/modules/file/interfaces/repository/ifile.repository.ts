import { FileEntitie } from '../../entities/file.entitie';

export interface IFileRepository {
  create(filename: string, fileUrl: string): Promise<FileEntitie>;

  getByColumn(column: string, value: any): Promise<FileEntitie | null>;

  getByFilename(filename: string): Promise<FileEntitie | null>;

  get(id: number): Promise<FileEntitie | null>;

  delete(instance: FileEntitie): Promise<void>;
}

export const FILE_REPOSITORY = Symbol('FILE_REPOSITORY');
