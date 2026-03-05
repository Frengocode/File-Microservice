import { FileDTO } from '../../dto/responses/file.dto';

export interface ICreateFileUseCase {
  execute(file: Express.Multer.File): Promise<FileDTO>;
}

export const CREATE_FILE_USE_CASE = Symbol('CREATE_FILE_USE_CASE');
