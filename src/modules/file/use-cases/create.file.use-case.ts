import { type S3, S3_SYMBOL } from 'src/common/s3/interfaces/is3';
import { FileDTO } from '../dto/responses/file.dto';
import {
  type IFileRepository,
  FILE_REPOSITORY,
} from '../interfaces/repository/ifile.repository';
import { ICreateFileUseCase } from '../interfaces/use-cases/icreate.file.use-case';
import { Injectable, Inject } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileEntitie } from '../entities/file.entitie';

@Injectable()
export class CreateFileUseCase implements ICreateFileUseCase {
  constructor(
    @Inject(FILE_REPOSITORY)
    private readonly fileRepository: IFileRepository,

    @Inject(S3_SYMBOL)
    private readonly s3: S3,

    private readonly configService: ConfigService,
  ) {}

  async execute(file: Express.Multer.File): Promise<FileDTO> {
    const bucket: string = this.configService.getOrThrow(
      'minio.buckets.filesBucket',
    );
    const [filename, fileUrl] = await this.s3.upload(bucket, file);
    const createdFile: FileEntitie = await this.fileRepository.create(
      filename,
      fileUrl,
    );
    return FileDTO.mapper(createdFile);
  }
}
