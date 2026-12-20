import { UrlV2ListResponse } from '@url-service/dtos/url-list-v2.dto';
import { toUrlV2Dto } from '@url-service/dtos/url-v2.dto';
import { UrlService } from '@url-service/services/url.service';
import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

export class UrlListV2Controller {
  constructor(private readonly urlService: UrlService) {}

  public async list(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const result = await this.urlService.getUrlsByUserId(
        req.user!.id,
        page,
        limit
      );

      const response: UrlV2ListResponse = {
        data: result.urls.map(toUrlV2Dto),
        meta: {
          version: 'v2',
          total: result.pagination.total,
          page: result.pagination.page,
          limit: result.pagination.limit,
          totalPages: result.pagination.pages,
          hasNext: result.pagination.page < result.pagination.pages,
        },
      };

      res.status(StatusCodes.OK).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export const createUrlListV2Controller = (urlService: UrlService) =>
  new UrlListV2Controller(urlService);
