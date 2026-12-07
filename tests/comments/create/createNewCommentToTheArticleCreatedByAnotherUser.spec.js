import { test } from '../../_fixtures/fixtures';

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

test(`Create new comment to the article created by another user`, async ({
  api,
  registeredUsers,
}) => {
  const response = await api.createComment(
    slug,
    { body: 'My comment' },
    registeredUsers[1].token,
  );

  await api.assertSuccessResponseCode(response);
});
