import { FileDTO } from '../../dto/responses/file.dto';

export interface IFileCache {
  getFileCacheSet(fileID: number, data: FileDTO): Promise<void>;
  getFileCache(fileID: number): Promise<FileDTO | null | undefined>;
  deleteFileCache(fileID: number): Promise<void>;
}

export const FILE_CACHE = Symbol('FILE_CACHE');
