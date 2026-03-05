import { Inject, Injectable } from '@nestjs/common';
import { IFileExistsVerifier } from '../../interfaces/verifiers/ifile.exists.verifier';
import {
  FILE_REPOSITORY,
  type IFileRepository,
} from '../../interfaces/repository/ifile.repository';
import { FileEntitie } from '../../entities/file.entitie';
import { FileNotFoundException } from '../../exceptions/exceptions';

@Injectable()
export class FileExistsVerifier implements IFileExistsVerifier {
  constructor(
    @Inject(FILE_REPOSITORY)
    private readonly fileRepository: IFileRepository,
  ) {}

  async verify(filename: string): Promise<void | never> {
    const exists: FileEntitie | null =
      await this.fileRepository.getByFilename(filename);
    if (!exists) {
      throw FileNotFoundException();
    }
  }
}
