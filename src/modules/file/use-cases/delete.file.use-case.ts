import {
  type IDeleteFileVerifier,
  DELETE_FILE_VERIFIER,
} from '../interfaces/verifiers/idelete.file.verifier';
import { IDeleteFileUseCase } from '../interfaces/use-cases/idelete.file.use-case';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileDTO } from '../dto/responses/file.dto';
import { FileEntitie } from '../entities/file.entitie';
import { type S3, S3_SYMBOL } from 'src/common/s3/interfaces/is3';
import { type IFileCache, FILE_CACHE } from '../interfaces/cache/ifile.cache';


@Injectable()
export class DeleteFileUseCase implements IDeleteFileUseCase {
  constructor(
    @Inject(DELETE_FILE_VERIFIER)
    private readonly deleteFileVerifier: IDeleteFileVerifier,

    @Inject(S3_SYMBOL)
    private readonly s3: S3,

    @Inject(FILE_CACHE)
    private readonly cache: IFileCache,

    private readonly configService: ConfigService,
  ) {}

  async execute(id: number): Promise<FileDTO | never> {
    const deletedFile: FileEntitie | never =
      await this.deleteFileVerifier.deleteOr404(id);

    const bucket: string = this.configService.getOrThrow(
      'minio.buckets.filesBucket',
    );
    await this.s3.delete(bucket, deletedFile.filename);
    await this.cache.deleteFileCache(id);
    return FileDTO.mapper(deletedFile);
  }
}
