import { FileDTO } from '../../dto/responses/file.dto';
import { Cache } from '@nestjs/cache-manager';
import { IFileCache } from '../../interfaces/cache/ifile.cache';
import { Inject, Injectable } from '@nestjs/common';
import { getFileCacheKey } from '../../interfaces/cache/keys';

@Injectable()
export class FileCache implements IFileCache {
  constructor(
    @Inject()
    private readonly cache: Cache,
  ) {}

  async getFileCacheSet(fileID: number, data: FileDTO): Promise<void> {
    const key: string = getFileCacheKey(fileID);
    await this.cache.set(key, data, 300000);
  }

  async getFileCache(fileID: number): Promise<FileDTO | null | undefined> {
    const key: string = getFileCacheKey(fileID);
    return await this.cache.get(key);
  }

  async deleteFileCache(fileID: number): Promise<void> {
    const key: string = getFileCacheKey(fileID);
    await this.cache.del(key);
  }
}
