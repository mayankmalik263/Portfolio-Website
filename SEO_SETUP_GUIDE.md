# Google and AI search: what is done and what to do

Site: https://mayankmalik.is-a.dev (main address since 25 Dec 2026). The old address, mayankmalik.vercel.app, sends every visitor to it.

## Done in the code

- Each page has its own title, description, main address and link preview (`src/lib/seo.ts`).
- Google reads who Mayank is, the site, each project and the questions as structured data (`Facts.tsx`).
- `/sitemap.xml` lists 20 pages and the project pictures. `/robots.txt` lets every crawler in.
- `/llms.txt` is a plain-text summary for AI tools. Google Search does not use it.
- Google Analytics 4 runs through Google Tag Manager, only after "Allow". Each page change is counted.

## Google Search Console (about 5 minutes)

1. Open https://search.google.com/search-console with the same Google account as before.
2. Click **Add property**, then **URL prefix**. Enter `https://mayankmalik.is-a.dev`.
3. Choose **HTML tag** and click **Verify**. The tag is already in the site. If Google shows a different code, put it in `verification.google` in `src/app/layout.tsx`.
4. Open **Sitemaps**, enter `sitemap.xml` and click **Submit**.
5. Open **URL inspection**, enter the home page and click **Request indexing**. Do the same for `/about`, `/work`, `/projects` and `/projects/parakh`.
6. Open the old property (`https://mayankmalik.vercel.app`), then **Settings**, then **Change of address**. Choose the new property. Do not delete the old property.

## Google Analytics

1. Open **Admin**, then **Data streams**, then the web stream. Change its address to `https://mayankmalik.is-a.dev`. The measurement ID stays the same.
2. Open **Admin**, then **Product links**, then **Search Console links**. Connect the new property.
3. Open the site, click "Allow" and look at **Reports**, then **Realtime**. Your visit must show.

## Bing (ChatGPT search and Copilot can use its results)

Bing Webmaster Tools does not accept the new address: "Max limit reached for number of sites registered under this domain" (25 Dec 2026). Many people share `is-a.dev`. Only the old address is in the account; leave it there.

IndexNow needs no account. After a push that adds or changes pages, wait for the deploy and run:

```
node scripts/indexnow.mjs
```

## Outside the site

- Use the same name, role and link on LinkedIn, GitHub and other profiles.
- Links from other sites help most: hackathon pages, UPES IET, client sites, posts about a project.
