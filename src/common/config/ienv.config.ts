export interface IEnvConfig {
  postgresql: IPostgreSQLConfig;
  minio: IS3MinIOConfig;
  application: IApplicationConfig;
  endpoint: IEndPoint;
  redis: IRedisConfig;
}

export interface IHostPort {
  host: string;
  port: number;
}

export interface IPostgreSQLConfig extends IHostPort {
  username: string;
  password: string;
  dbname: string;
}

export interface IBucketsConfig {
  filesBucket: string;
}

export interface IS3MinIOConfig {
  endPoint: string;
  accessKey: string;
  secretKey: string;
  port: number;

  // buckets
  buckets: IBucketsConfig;
}

export interface IEndPoint {
  // upload file endpoint
  uploadFileEndpoint: string;
}

export interface IRedisConfig {
  url: string;
  defaultTTL: number;
}

export interface IApplicationConfig {
  port: number;
  domain: string;
}
