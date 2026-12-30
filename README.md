# Abbas Tati, AI Engineer

Personal portfolio in English and Arabic: https://abbastati27.github.io/portfolio/

## Run it

```sh
npm install
npm run dev
```

On Windows, keep the project in a short folder such as `C:\dev\portfolio`. Very long paths break the install.

## Change the content

All text is in `src/content.ts`, with English and Arabic side by side. The type check fails if either language is missing.

Only add details that are already public.

Photos and company logos are in `public/`. Blur any screen that shows internal systems before adding a photo. The tool logos in `src/icons.ts` come from [Simple Icons](https://simpleicons.org) (CC0).

`public/share.jpg` is the preview shown when the link is shared.

## Publish

```sh
npm run deploy
```

This checks the types, builds both pages and pushes them to the `gh-pages` branch.
