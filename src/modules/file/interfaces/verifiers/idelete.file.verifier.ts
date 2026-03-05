import { FileEntitie } from '../../entities/file.entitie';

export interface IDeleteFileVerifier {
  deleteOr404(id: number): Promise<FileEntitie | never>;
}

export const DELETE_FILE_VERIFIER = Symbol('DELETE_FILE_VERIFIER');
