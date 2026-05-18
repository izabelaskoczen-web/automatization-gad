import { APIRequestContext, APIResponse } from '@playwright/test';

export type ArticleCreatePayload = {
  title: string;
  body: string;
  date: string;
  image?: string;
};

export class ArticlesApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async createArticle(
    payload: Record<string, unknown>,
    authToken?: string,
  ): Promise<APIResponse> {
    const headers = authToken
      ? { Authorization: `Bearer ${authToken}` }
      : undefined;

    return await this.request.post('/api/articles', {
      data: payload,
      headers,
    });
  }
}
