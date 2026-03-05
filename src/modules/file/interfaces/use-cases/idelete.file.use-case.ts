import { FileDTO } from '../../dto/responses/file.dto';

export interface IDeleteFileUseCase {
  execute(id: number): Promise<FileDTO | never>;
}

export const DELETE_FILE_USE_CASE = Symbol('DELETE_FILE_USE_CASE');
