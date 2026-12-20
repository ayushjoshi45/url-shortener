import { UrlV2Dto } from '@url-service/dtos/url-v2.dto';

export interface UrlV2ListResponse {
  data: UrlV2Dto[];
  meta: {
    version: 'v2';
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
  };
}
