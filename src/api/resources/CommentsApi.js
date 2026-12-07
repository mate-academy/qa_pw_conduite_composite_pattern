import { expect } from '@playwright/test';
import { BaseApi } from '../BaseApi';
import { ROUTES } from '../../constants/apiRoutes';

export class CommentsApi extends BaseApi {
  constructor(client) {
    super(client);
    this._headers = { 'content-type': 'application/json' };
  }

  buildHeaders(token) {
    const headers = { ...this._headers };

    if (token) {
      headers.authorization = `Token ${token}`;
    }

    return headers;
  }

  async createComment(slug, comment, token = null) {
    return await this.step(`Create new comment`, async () => {
      return await this.client.post(ROUTES.articles(slug).comments, {
        data: { comment },
        headers: this.buildHeaders(token),
      });
    });
  }

  async deleteComment(slug, commentId, token = null) {
    return await this.step(`Delete comment`, async () => {
      return await this.client.delete(
        ROUTES.articles(slug).comment(commentId),
        { headers: this.buildHeaders(token) },
      );
    });
  }

  async parseCommentIdFromResponse(response) {
    const body = await this.parseBody(response);

    return body.comment.id;
  }

  async assertCommentBodyHasCorrectValue(response, text) {
    await this.step(`Assert comment body is correct`, async () => {
      const body = await this.parseBody(response);

      expect(body.comment.body).toBe(text);
    });
  }
}
