import { Module } from '@nestjs/common';
import { Config } from '../config/config';
import { IEnvConfig } from '../config/ienv.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { type TypeOrmModuleOptions } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: async () => {
        const config: IEnvConfig = Config();
        const typeOrmConfig: TypeOrmModuleOptions = {
          type: 'postgres',
          username: config.postgresql.username,
          password: config.postgresql.password,
          host: config.postgresql.host,
          port: config.postgresql.port,
          database: config.postgresql.dbname,
          synchronize: true,
          autoLoadEntities: true,
        };
        return typeOrmConfig
      },
    }),
  ],
})
export class DatabaseModule {}
