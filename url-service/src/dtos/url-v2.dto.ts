import { UrlResponseDto } from '@url-service/dtos/url-response.dto';

export interface UrlV2Dto {
  id: string;
  shortCode: string;
  originalUrl: string;
  shortUrl: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UrlV2CreateResponse {
  data: UrlV2Dto;
  meta: {
    version: 'v2';
  };
}

export const toUrlV2Dto = (url: UrlResponseDto): UrlV2Dto => ({
  id: url.id,
  shortCode: url.shortCode,
  originalUrl: url.originalUrl,
  shortUrl: url.shortUrl,
  createdAt: url.createdAt,
  updatedAt: url.updatedAt,
});
