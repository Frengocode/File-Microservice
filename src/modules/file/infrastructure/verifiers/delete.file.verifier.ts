import { IDeleteFileVerifier } from '../../interfaces/verifiers/idelete.file.verifier';
import {
  type IFileRepository,
  FILE_REPOSITORY,
} from '../../interfaces/repository/ifile.repository';
import { Inject, Injectable } from '@nestjs/common';
import { FileEntitie } from '../../entities/file.entitie';
import { FileNotFoundException } from '../../exceptions/exceptions';

@Injectable()
export class DeleteFileVerifier implements IDeleteFileVerifier {
  constructor(
    @Inject(FILE_REPOSITORY)
    private readonly fileRepository: IFileRepository,
  ) {}

  async deleteOr404(id: number): Promise<FileEntitie | never> {
    const file: FileEntitie | null = await this.fileRepository.get(id);
    if (!file) {
      throw FileNotFoundException();
    }
    await this.fileRepository.delete(file);
    file.id = id
    return file;
  }
}
