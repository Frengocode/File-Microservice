import {
  IEnvConfig,
  IPostgreSQLConfig,
  IS3MinIOConfig,
  IBucketsConfig,
  IEndPoint,
  IApplicationConfig,
  IRedisConfig,
} from './ienv.config';

export const Config = (): IEnvConfig => {
  const postgresql: IPostgreSQLConfig = {
    username: process.env.POSTGRESQL_USERNAME ?? 'postgres',
    password: process.env.POSTGRESQL_PASSWORD ?? 'postgres',
    port: Number(process.env.POSTGRESQL_PORT ?? 5432),
    host: process.env.POSTGRESQL_HOST ?? 'localhost',
    dbname: process.env.POSTGRESQL_DBNAME ?? process.env.POSTGRESQL_DB_NAME ?? 'filedb',
  };

  const buckets: IBucketsConfig = {
    filesBucket:
      process.env.BUCKETS_FILE_BUCKET ??
      process.env.BUCKETS_FILES_BUCKET ??
      'files-bucket',
  };

  const minio: IS3MinIOConfig = {
    endPoint: process.env.MINIO_END_POINT ?? 'localhost',
    secretKey: process.env.MINIO_SECRET_KEY ?? 'minioadmin',
    accessKey: process.env.MINIO_ACCESS_KEY ?? 'minioadmin',
    port: Number(process.env.MINIO_PORT ?? 9000),
    buckets: buckets,
  };

  const endpoint: IEndPoint = {
    uploadFileEndpoint:
      process.env.ENDPOINT_UPLOAD_FILE_ENDPOINT ?? process.env.END_POINT ?? 'file/stream/',
  };

  const application: IApplicationConfig = {
    port: Number(process.env.APPLICATION_PORT ?? 3000),
    domain: process.env.APPLICATION_DOMAIN ?? 'localhost:3000',
  };

  const redisUrl: string =
    process.env.REDIS_URL ??
    `redis://${process.env.REDIS_HOST ?? 'localhost'}:${process.env.REDIS_PORT ?? '6379'}/0`;

  const redisDefaultTtl: number = Number(
    process.env.REDIS_DEFAULT_TTL ?? process.env.REDIS_DEFAULT_CACHE_TTL ?? 300_000,
  );

  const redis: IRedisConfig = {
    url: redisUrl,
    defaultTTL: redisDefaultTtl,
  };

  const config: IEnvConfig = {
    postgresql: postgresql,
    minio: minio,
    application: application,
    endpoint: endpoint,
    redis: redis,
  };
  return config;
};
