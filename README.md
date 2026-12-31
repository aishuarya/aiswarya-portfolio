# Aiswarya P M: portfolio

- React, TypeScript and Vite frontend, built to finished HTML pages
- Java 21 and Spring Boot backend that supplies newer GitHub projects, Medium articles and YouTube videos
- Docker Compose for local development

## Run locally

Requirements: Docker Desktop or Docker Engine with the Compose plugin.

```bash
docker compose up --build
```

`GITHUB_USERNAME`, `MEDIUM_USERNAME`, `YOUTUBE_CHANNEL_ID` and `GITHUB_TOKEN` can be set in a `.env` file. All but the token already have defaults in `docker-compose.yml`.

Open:
- Portfolio: http://localhost:5173
- Backend health: http://localhost:8080/api/health
- GitHub projects: http://localhost:8080/api/projects
- Articles: http://localhost:8080/api/articles
- Videos: http://localhost:8080/api/videos

The frontend can be run independently with `npm install && npm run dev` from `frontend/`.
The backend can be run independently with `mvn spring-boot:run` from `backend/`.

## Edit the content

Published artifacts are in `frontend/content/production.json`, tools in `frontend/content/tools.json` and posts in `frontend/content/posts/`. The rest is in `frontend/src/data/`:

| File | What it holds |
| --- | --- |
| `site.ts` | Your domain, used by canonical links, sitemap, robots.txt, llms.txt, the feed and structured data |
| `profile.ts` | Name, title, headline, summary, contact links |
| `projects.ts` | The large project, and card text for repositories with no description on GitHub |
| `delivery.ts` | The stages in "How I get a service to production" |
| `experience.ts` | Jobs. `start` and `end` place each bar on the career trace |
| `channels.ts` | YouTube, Instagram and other profiles, and videos to hide |
| `skills.ts` | Skill groups |
| `puzzle.ts` | The "Fix the pod" puzzle: the facts, the choices and what each one does |

**Projects:** the smaller cards are your own repositories that you have starred on GitHub. Star or unstar them to choose. A description on GitHub replaces the text in `projects.ts`.

## The name, the terminal and the puzzle

- **Name:** a green pixel runs through the dots. In `profile.ts`, set `nameEffect` to `'one'` for one pixel through the whole name, or `'each'` for one in every letter.
- **Terminal:** commands are in `frontend/src/components/Terminal.tsx`. Their answers come from the same files as the rest of the site. To add one, add an entry to `commands`.
- **Puzzle:** change the text in `puzzle.ts` to set a new one.

Visitors who ask their device for less motion see the name without the running pixel.

## New videos and articles

The published site rebuilds itself every 3 hours (see Deploy), so new YouTube videos, Medium articles and starred projects appear without you doing anything.

- The public feeds hold only the newest items: 15 videos on YouTube, 10 articles on Medium. Older ones stay on the site, because each build carries over what is already live. `hiddenVideos` in `channels.ts` removes a video.
- If a service can't be reached, the site keeps what it had.
- To publish at once, open the Actions tab on GitHub, choose "Publish the site", then "Run workflow".

## Add a post or doc

Add one Markdown file to `frontend/content/posts/`. It gets a card in "Posts and docs", a full page, and a place in the search, sitemap and feed. The file name becomes the address: `load-test-an-api.md` is `/posts/load-test-an-api`.

```yaml
---
title: Load test an API before release
category: Performance testing
date: 2027-01-15
summary: One or two sentences for the card and for search results.
tags: [gatling, performance]
---
```

`category` is free text, and each new one gets its own filter button. Each `##` heading becomes a step in the contents list. Optional lines:

- `cover: /post-images/name.png` shows a picture on the card instead of the steps.
- `draft: true` keeps the post off the live site.
- `url: https://...` is for something published elsewhere, such as LinkedIn. It is listed under Articles and links there.

`draft` is set on the three posts already in the folder. Until one is published, the live site leaves the section out.

## Add a tool

Add one entry to `frontend/content/tools.json`. Every tool is drawn with the same template and joins the swipeable row.

```json
{
  "name": "Text compare",
  "summary": "Paste two texts and see exactly what changed.",
  "link": "/tools/text-compare",
  "tags": ["Text"],
  "features": [{ "name": "Side by side", "about": "Both versions next to each other" }],
  "pictures": [{ "src": "/tool-images/compare-1.png", "alt": "Two texts side by side" }]
}
```

Only `name` and `summary` are required. A tool with no `link` counts as planned and stays off the live site. `tools.schema.json` describes every field, editors such as VS Code use it for suggestions, and the build stops with a clear message if an entry is wrong.

For a tool that runs on this site, also create its component in `frontend/src/pages/` and add it to `pages` in `frontend/src/pages/index.tsx` with the same path as `link`. A tool hosted elsewhere needs only the JSON entry.

## Add a production project

Add one entry to `artifacts` in `frontend/content/production.json`. Each entry gets its own container, and two or more become swipeable by themselves.

```json
{
  "name": "My project",
  "summary": "What it does, in one to three sentences.",
  "link": "https://my-project.example.com",
  "code": "https://github.com/me/my-project",
  "features": [{ "name": "Fast", "about": "Why that matters" }],
  "docker": { "image": "me/my-project", "run": "docker run --rm -p 8080:8080" },
  "maven": { "group": "io.github.me", "artifact": "my-project" },
  "pictures": [{ "src": "/project-images/my-project.webp", "alt": "What the picture shows" }]
}
```

Only `name` and `summary` are required, but the live site shows a project once it has a `link`, or is on Docker Hub or Maven Central. Versions are looked up at every build, so a new release shows up by itself. `production.schema.json` describes every field, and the build stops with a clear message if an entry is wrong.

## Add pictures

Put the files in `frontend/public/`. Two or more become swipeable by themselves:

- **Tool or published artifact:** list them in `pictures`.
- **Main project:** list them in `pictures` in `projects.ts`.
- **Post:** put them on lines next to each other, `![What it shows](/post-images/one.png)`.

## Drafts

Draft posts and planned tools show in `npm run dev` and `npm run build:preview`. `npm run build` always leaves them out.

## How the build works

`npm run build` in `frontend/`:

1. `sync` saves your current GitHub projects, Medium articles and YouTube videos in `src/content/snapshot.json`. If a service is unreachable, it keeps the last saved copy.
2. Vite builds the site.
3. `scripts/prerender.mjs` writes each page as finished HTML in `dist/`, plus Markdown copies, `feed.xml`, `llms.txt`, `robots.txt` and `sitemap.xml`.

All text is in the HTML, so crawlers that do not run JavaScript can read it. Animations only move things and never hide text.

## Deploy

The live site is only the finished pages in `frontend/dist`, on Firebase Hosting's free Spark plan. The Spring Boot backend and Docker Compose are for running everything on your own computer and are not deployed.

`.github/workflows/firebase-hosting-merge.yml` builds and publishes on every push to `main` and every 3 hours. `firebase.json` holds the hosting settings.

### First time

1. **Buy the domain** and set it in `frontend/src/data/site.ts`. Do this first: the build also reads the last published copy from that address.
2. **Create a Firebase project** at https://console.firebase.google.com on the Spark plan. Google Analytics is not needed.
3. **Create a GitHub repository** and push this folder to its `main` branch. The first publish fails, because GitHub has no key yet.
4. **Name the project** in `.firebaserc`. It is set to `portfolio-f9a2d`. Without this file the job stops with "No currently active project".
5. **Give GitHub a key** for that project:
   1. In the Google Cloud console open [Service accounts](https://console.cloud.google.com/iam-admin/serviceaccounts), choose the project and create one, for example `github-deploy`.
   2. Give it these roles: Firebase Hosting Admin, Firebase Authentication Admin, Service Usage Consumer, API Keys Viewer and Cloud Run Viewer.
   3. Open its Keys tab, add a JSON key and save the file outside this folder.
   4. On GitHub open Settings, then "Secrets and variables", then Actions. Add a secret named `FIREBASE_SERVICE_ACCOUNT` and paste the whole file in.
   5. Delete the downloaded file. Anyone who has it can publish to your site.

   `npx firebase-tools init hosting:github` is meant to do step 5 for you, but it can stop with "Unknown service account". If it works, put the secret name it prints in `firebase-hosting-merge.yml`, and keep that file when it asks to overwrite it.
6. **Commit and push.** The site opens at https://portfolio-f9a2d.web.app.
7. **Connect the domain:** in the Firebase console open Hosting, choose "Add custom domain", and add the DNS records it shows at your registrar. At Cloudflare, set those records to "DNS only". The HTTPS certificate is free and automatic.
8. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

### Good to know

- The free plan allows 10 GB of storage and 360 MB of traffic a day. The site uses about 1 MB of storage per version.
- In a public repository, GitHub stops scheduled runs after 60 days without activity. Any push, or the "Enable workflow" button in the Actions tab, starts them again.
- **With the backend:** to have updates within 15 minutes, deploy `backend/` too, set `VITE_API_BASE_URL` to its HTTPS address ending in `/api` when building, and set `CORS_ALLOWED_ORIGINS` on the backend to the site's address.

## Security

- Keep `.env` out of Git.
- Do not put GitHub or YouTube API secrets in Vite `VITE_*` variables.
- Configure HTTPS, domain DNS, CORS and secrets in your hosting provider.
- Add rate limiting and monitoring before accepting public form submissions.
