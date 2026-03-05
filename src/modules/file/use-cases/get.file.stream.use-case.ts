import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Readable } from 'node:stream';
import { IGetFileStreamUseCase } from '../interfaces/use-cases/iget.file.stream.use-case';
import { type S3, S3_SYMBOL } from 'src/common/s3/interfaces/is3';
import {
  type IFileExistsVerifier,
  FILE_EXISTS_VERIFIER,
} from '../interfaces/verifiers/ifile.exists.verifier';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GetFileStreamUseCase implements IGetFileStreamUseCase {
  constructor(
    @Inject(S3_SYMBOL)
    private readonly s3: S3,

    @Inject(FILE_EXISTS_VERIFIER)
    private readonly fileExistsVerifier: IFileExistsVerifier,

    @Inject()
    private configService: ConfigService,
  ) {}

  async execute(filename: string): Promise<Readable> {
    await this.fileExistsVerifier.verify(filename);
    const bucket: string = this.configService.getOrThrow(
      'minio.buckets.filesBucket',
    );
    try {
      return await this.s3.get(bucket, filename);
    } catch (error: unknown) {
      if (this.isNoSuchKeyError(error)) {
        throw new NotFoundException('File not found in object storage');
      }
      throw error;
    }
  }

  private isNoSuchKeyError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: string }).code === 'NoSuchKey'
    );
  }
}
