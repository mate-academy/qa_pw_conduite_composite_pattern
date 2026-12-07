import { test } from '../../_fixtures/fixtures';
import { NO_CONTENT } from '../../../src/constants/responceCodes';

test.use({ usersNumber: 2 });

let slug;

test.beforeEach(async ({ registeredUsers, api, articleWithOneTag }) => {
  const response = await api.createArticle(
    articleWithOneTag,
    registeredUsers[0].token,
  );

  await api.assertSuccessResponseCode(response);

  slug = await api.articles.parseSlugFromResponse(response);
});

test(`Delete comment added by the another user`, async ({
  api,
  registeredUsers,
}) => {
  const createResponse = await api.createComment(
    slug,
    { body: 'My comment' },
    registeredUsers[1].token,
  );

  await api.assertSuccessResponseCode(createResponse);

  const commentId =
    await api.comments.parseCommentIdFromResponse(createResponse);

  const deleteResponse = await api.deleteComment(
    slug,
    commentId,
    registeredUsers[0].token,
  );

  await api.assertResponseCode(deleteResponse, 403);
});
