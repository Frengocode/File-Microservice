import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FileModule } from './modules/file/file.module';
import { GlobalConfigModule } from './common/config/config.module';
import { DatabaseModule } from './common/database/database.module';
import { S3Module } from './common/s3/s3.module';
import { GlobalCacheModule } from './common/cache/cache.module';

@Module({
  imports: [
    GlobalConfigModule,
    FileModule,
    DatabaseModule,
    S3Module,
    GlobalCacheModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
