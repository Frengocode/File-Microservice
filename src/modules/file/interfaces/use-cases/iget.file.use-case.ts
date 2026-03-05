import { FileDTO } from '../../dto/responses/file.dto';

export interface IGetFileUseCase {
  execute(id: number): Promise<FileDTO | never>;
}

export const GET_FILE_USE_CASE = Symbol('GET_FILE_USE_CASE');
