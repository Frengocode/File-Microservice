import { Readable } from 'node:stream';

export interface IGetFileStreamUseCase {
  execute(filename: string): Promise<Readable>;
}

export const GET_FILE_STREAM_USE_CASE = Symbol('GET_FILE_STREAM_USE_CASE');
