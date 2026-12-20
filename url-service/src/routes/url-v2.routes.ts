import { UrlListV2Controller } from '@url-service/controllers/url-list-v2.controller';
import { UrlV2Controller } from '@url-service/controllers/url-v2.controller';
import { AuthMiddleware } from '@url-service/middlewares/auth.middleware';
import { validateRequest } from '@url-service/middlewares/validation.middleware';
import {
  createSchema,
  getUserUrlsSchema,
} from '@url-service/validations/url.schema';
import { Router } from 'express';

export const createUrlV2Router = (
  urlV2Controller: UrlV2Controller,
  urlListV2Controller: UrlListV2Controller,
  authMiddleware: AuthMiddleware
) => {
  const router = Router();

  router.post(
    '/',
    authMiddleware.authenticate.bind(authMiddleware),
    validateRequest(createSchema),
    urlV2Controller.create.bind(urlV2Controller)
  );

  router.get(
    '/user',
    authMiddleware.authenticate.bind(authMiddleware),
    validateRequest(getUserUrlsSchema),
    urlListV2Controller.list.bind(urlListV2Controller)
  );

  return router;
};
