export interface IFileExistsVerifier {
  verify(filename: string): Promise<void | never>;
}

export const FILE_EXISTS_VERIFIER = Symbol('FILE_EXISTS_VERIFIRE');
