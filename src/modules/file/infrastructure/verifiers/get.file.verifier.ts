import { Inject, Injectable } from '@nestjs/common';
import { IGetFileVerifier } from '../../interfaces/verifiers/iget.file.verifier';
import {
  FILE_REPOSITORY,
  type IFileRepository,
} from '../../interfaces/repository/ifile.repository';
import { FileEntitie } from '../../entities/file.entitie';
import { FileNotFoundException } from '../../exceptions/exceptions';

@Injectable()
export class GetFileVerifier implements IGetFileVerifier {
  constructor(
    @Inject(FILE_REPOSITORY)
    public fileRepository: IFileRepository,
  ) {}

  async getOr404(id: number): Promise<FileEntitie | never> {
    const file: FileEntitie | null = await this.fileRepository.get(id);
    if (!file) {
      throw FileNotFoundException();
    }
    return file;
  }
}
