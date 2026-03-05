import { Module } from '@nestjs/common';
import { MinioModule } from '@nestjs-mod/minio';
import { Config } from '../config/config';
import { IEnvConfig } from '../config/ienv.config';
import { MinIO } from './infrastructure/minio.s3';
import { S3_SYMBOL } from './interfaces/is3';

@Module({
  imports: [
    MinioModule.forRoot({
      staticEnvironments: (() => {
        const config: IEnvConfig = Config();
        return {
          minioServerHost: config.minio.endPoint,
          minioServerPort: config.minio.port,
          minioAccessKey: config.minio.accessKey,
          minioSecretKey: config.minio.secretKey,
          minioUseSSL: 'false',
          minioDefaultUserId: 'default',
        };
      })(),
    }),
  ],
  providers: [
    MinIO,
    {
      provide: S3_SYMBOL,
      useExisting: MinIO,
    },
  ],
  exports: [S3_SYMBOL],
})
export class S3Module {}
