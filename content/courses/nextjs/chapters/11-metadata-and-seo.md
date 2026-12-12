---
{
  "title": "Metadata, sitemaps, and OG images",
  "excerpt": "Titles, Open Graph, JSON-LD, and a sitemap generated from your routes.",
  "order": 11
}
---

Read [Metadata and OG images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images).

## What to study

- The static `metadata` object and the `generateMetadata` function
- Titles, descriptions, and canonical URLs
- Open Graph and Twitter images, including `opengraph-image` file conventions and `ImageResponse` when the image must be generated
- `sitemap.ts` and `robots.ts`
- `generateSitemaps` when one file is not enough
- JSON-LD for a post or a product, rendered from the same data as the page
- What is indexed: a `noindex` page, a draft, and a route behind auth should not all share one default

## Lab

Set a title template in the root layout. Give each post its own title and description from `generateMetadata`. Add `app/sitemap.ts` that lists `/` and every post slug. View the page source and find the `og:` tags.

## Before you move on

A shared link shows the right title and image, and `/sitemap.xml` lists only public URLs.

Official references: [sitemap](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap), [JSON-LD](https://nextjs.org/docs/app/guides/json-ld), [`generateSitemaps`](https://nextjs.org/docs/app/api-reference/functions/generate-sitemaps).
