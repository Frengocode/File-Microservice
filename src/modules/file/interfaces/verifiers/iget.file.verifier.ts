import { FileEntitie } from '../../entities/file.entitie';

export interface IGetFileVerifier {
  getOr404(id: number): Promise<FileEntitie | never>;
}

export const GET_FILE_VERIFIER = Symbol('GET_FILE_VERIFIER');
