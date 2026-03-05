import KeyvRedis from '@keyv/redis';
import { CacheModule } from '@nestjs/cache-manager';
import { Module } from '@nestjs/common';
import { Config } from '../config/config';
import { IEnvConfig } from '../config/ienv.config';

@Module({
  imports: [
    CacheModule.registerAsync({
      isGlobal: true,
      useFactory: () => {
        const config: IEnvConfig = Config();

        return {
          ttl: config.redis.defaultTTL,
          stores: [new KeyvRedis(config.redis.url)],
        };
      },
    }),
  ],
})
export class GlobalCacheModule {}
