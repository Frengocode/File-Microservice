import { Inject } from '@nestjs/common';
import { IGetFileUseCase } from '../interfaces/use-cases/iget.file.use-case';
import {
  GET_FILE_VERIFIER,
  type IGetFileVerifier,
} from '../interfaces/verifiers/iget.file.verifier';
import { FileDTO } from '../dto/responses/file.dto';
import { FileEntitie } from '../entities/file.entitie';
import { type IFileCache, FILE_CACHE } from '../interfaces/cache/ifile.cache';

export class GetFileUseCase implements IGetFileUseCase {
  constructor(
    @Inject(GET_FILE_VERIFIER)
    private readonly getFileVerifier: IGetFileVerifier,

    @Inject(FILE_CACHE)
    private readonly fileCache: IFileCache,
  ) {}

  async execute(id: number): Promise<FileDTO | never> {
    const cache: FileDTO | null | undefined =
      await this.fileCache.getFileCache(id);
    if (cache) {
      console.log("CACHE", cache)
      return cache;
    }
    const file: FileEntitie | never = await this.getFileVerifier.getOr404(id);
    const response: FileDTO = FileDTO.mapper(file);
    await this.fileCache.getFileCacheSet(id, response);
    return response;
  }
}
