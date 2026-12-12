---
{
  "title": "Testing",
  "excerpt": "Unit tests with Vitest or Jest, and one end-to-end path with Playwright.",
  "order": 13
}
---

Read the official [testing guide](https://nextjs.org/docs/app/guides/testing). It covers Vitest, Jest, Playwright, and Cypress. Pick Vitest and Playwright unless a codebase already uses the other pair.

## What to study

- Vitest or Jest for a function and a component that does not need the whole server
- Playwright or Cypress for a path a user can click: open a page, submit a form, see the new row
- Test the Server Function's rules by calling it with a fake session, and test the page by using the form
- Stable selectors. Do not assert on Tailwind class names
- `next build` in CI, with the [CI build cache](https://nextjs.org/docs/app/guides/ci-build-caching) so the job is not cold every time
- Debugging a failing server render with the [debugging guide](https://nextjs.org/docs/app/guides/debugging) and Next.js DevTools

## Lab

Add a unit test for the slug or validation helper. Add one Playwright test that creates a post and expects the title on `/blog`. Run both locally and in a GitHub Actions workflow on the pull request.

## Before you move on

A pull request fails when the form path breaks, without you clicking through it by hand.

Official setup pages: [Vitest](https://nextjs.org/docs/app/guides/testing/vitest), [Playwright](https://nextjs.org/docs/app/guides/testing/playwright), [Jest](https://nextjs.org/docs/app/guides/testing/jest), [Cypress](https://nextjs.org/docs/app/guides/testing/cypress).
