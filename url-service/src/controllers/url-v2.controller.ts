import { toUrlV2Dto, UrlV2CreateResponse } from '@url-service/dtos/url-v2.dto';
import { UrlService } from '@url-service/services/url.service';
import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export class UrlV2Controller {
  constructor(private readonly urlService: UrlService) {}

  public async create(req: Request, res: Response, next: NextFunction) {
    try {
      const url = await this.urlService.createShortUrl(req.body, req.user!.id);

      const response: UrlV2CreateResponse = {
        data: toUrlV2Dto(url),
        meta: { version: 'v2' },
      };

      res.status(StatusCodes.CREATED).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const createUrlV2Controller = (urlService: UrlService) =>
  new UrlV2Controller(urlService);
