import appConfig from '@url-service/config/app.config';
import redisConfig from '@url-service/config/redis.config';
import { createUrlController } from '@url-service/controllers/url.controller';
import { createUrlListV2Controller } from '@url-service/controllers/url-list-v2.controller';
import { createUrlV2Controller } from '@url-service/controllers/url-v2.controller';
import { createAuthMiddleware } from '@url-service/middlewares/auth.middleware';
import { createAnalyticsProducer } from '@url-service/producers/analytics.producer';
import { createUrlRepository } from '@url-service/repositories/url.repository';
import { createUrlRouter } from '@url-service/routes/url.routes';
import { createUrlV2Router } from '@url-service/routes/url-v2.routes';
import { createAuthService } from '@url-service/services/auth.service';
import { createRedisService } from '@url-service/services/redis.service';
import { createUrlService } from '@url-service/services/url.service';
import mongoose from 'mongoose';

// Repositories
const urlRepository = createUrlRepository();

// Services
const authService = createAuthService(appConfig);
const urlService = createUrlService(urlRepository, appConfig);
const redisService = createRedisService(redisConfig);

// Producers
const analyticsProducer = createAnalyticsProducer();

// Middlewares
const authMiddleware = createAuthMiddleware(authService);

// Controllers
const urlController = createUrlController(
  urlService,
  analyticsProducer,
  redisService
);
const urlV2Controller = createUrlV2Controller(urlService);
const urlListV2Controller = createUrlListV2Controller(urlService);

// Routers
const urlRouter = createUrlRouter(urlController, authMiddleware);
const urlV2Router = createUrlV2Router(
  urlV2Controller,
  urlListV2Controller,
  authMiddleware
);

export const container = {
  repositories: {
    urlRepository,
  },
  services: {
    authService,
    urlService,
    redisService,
  },
  controllers: {
    urlController,
    urlV2Controller,
    urlListV2Controller,
  },
  routers: {
    urlRouter,
    urlV2Router,
  },
  middlewares: {
    authMiddleware,
  },
  producers: {
    analyticsProducer,
  },
};

export const closeConnections = async () => {
  await mongoose.disconnect();
};
