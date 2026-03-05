import { randomUUID } from 'node:crypto';
import { extname } from 'node:path';
import { Readable } from 'node:stream';
import { S3 } from '../interfaces/is3';
import { Injectable } from '@nestjs/common';
import { MinioService } from '@nestjs-mod/minio';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MinIO implements S3 {
  constructor(
    private readonly client: MinioService,
    private readonly configService: ConfigService,
  ) {}

  async upload(
    bucket: string,
    file: Express.Multer.File,
  ): Promise<[string, string]> {
    const extension = extname(file.originalname);
    const filename: string = `${randomUUID()}${extension}`;
    const fileUrl: string = this.fileUrlGenerator(filename);

    // Ensure target bucket exists before upload.
    await this.initBucket(bucket);
    await this.client.putObject(bucket, filename, file.buffer, file.size, {
      'Content-Type': file.mimetype,
    });

    return [filename, fileUrl];
  }

  async get(bucket: string, filename: string): Promise<Readable> {
    return this.client.getObject(bucket, filename);
  }

  private async initBucket(bucket: string): Promise<void> {
    if (!(await this.client.bucketExists(bucket))) {
      await this.client.makeBucket(bucket);
    }
  }

  async delete(bucket: string, filename: string): Promise<void> {
    await this.client.removeObject(bucket, filename);
  }

  private fileUrlGenerator(filename: string): string {
    const domain: string = this.configService.getOrThrow('application.domain');
    const uploadFileEndPoint: string = this.configService.getOrThrow(
      'endpoint.uploadFileEndpoint',
    );

    return `http://${domain}/${uploadFileEndPoint}/${filename}`;
  }
}
