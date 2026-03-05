import { Config } from './config';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: Config,
    }),
  ],
})
export class GlobalConfigModule {}
