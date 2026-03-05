import { HttpException, HttpStatus } from '@nestjs/common';

export const FileNotFoundException = (): never => {
  throw new HttpException('File not found', HttpStatus.NOT_FOUND);
};
