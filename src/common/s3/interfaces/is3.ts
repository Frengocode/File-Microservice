import { Readable } from 'node:stream';

export interface S3 {
  upload(bucket: string, file: Express.Multer.File): Promise<[string, string]>;
  get(bucket: string, filename: string): Promise<Readable>;
  delete(bucket: string, filename: string): Promise<void>;
}

export const S3_SYMBOL = Symbol('S3');
