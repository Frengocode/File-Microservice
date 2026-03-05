import { Module } from '@nestjs/common';
import { FileController } from './file.controller';
import { S3Module } from 'src/common/s3/s3.module';
import { DELETE_FILE_USE_CASE } from './interfaces/use-cases/idelete.file.use-case';
import { DELETE_FILE_VERIFIER } from './interfaces/verifiers/idelete.file.verifier';
import { GET_FILE_VERIFIER } from './interfaces/verifiers/iget.file.verifier';
import { GET_FILE_USE_CASE } from './interfaces/use-cases/iget.file.use-case';
import { CREATE_FILE_USE_CASE } from './interfaces/use-cases/icreate.file.use-case';
import { DeleteFileUseCase } from './use-cases/delete.file.use-case';
import { DeleteFileVerifier } from './infrastructure/verifiers/delete.file.verifier';
import { GetFileUseCase } from './use-cases/get.file.use-case';
import { GetFileVerifier } from './infrastructure/verifiers/get.file.verifier';
import { FILE_REPOSITORY } from './interfaces/repository/ifile.repository';
import { FileRepository } from './infrastructure/repository/file.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FileEntitie } from './entities/file.entitie';
import { CreateFileUseCase } from './use-cases/create.file.use-case';
import { FILE_CACHE } from './interfaces/cache/ifile.cache';
import { FileCache } from './infrastructure/cache/file.cache';
import { GET_FILE_STREAM_USE_CASE } from './interfaces/use-cases/iget.file.stream.use-case';
import { FILE_EXISTS_VERIFIER } from './interfaces/verifiers/ifile.exists.verifier';
import { GetFileStreamUseCase } from './use-cases/get.file.stream.use-case';
import { FileExistsVerifier } from './infrastructure/verifiers/file.existis.verifier';

@Module({
  imports: [S3Module, TypeOrmModule.forFeature([FileEntitie])],
  controllers: [FileController],
  providers: [
    { provide: CREATE_FILE_USE_CASE, useClass: CreateFileUseCase },
    { provide: DELETE_FILE_USE_CASE, useClass: DeleteFileUseCase },
    { provide: DELETE_FILE_VERIFIER, useClass: DeleteFileVerifier },
    { provide: GET_FILE_USE_CASE, useClass: GetFileUseCase },
    { provide: GET_FILE_VERIFIER, useClass: GetFileVerifier },
    { provide: FILE_REPOSITORY, useClass: FileRepository },
    { provide: FILE_CACHE, useClass: FileCache },
    { provide: GET_FILE_STREAM_USE_CASE, useClass: GetFileStreamUseCase },
    { provide: FILE_EXISTS_VERIFIER, useClass: FileExistsVerifier },
  ],
})
export class FileModule {}
