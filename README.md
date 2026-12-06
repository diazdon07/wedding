# Michelle & Don — Wedding site

A static wedding site with the schedule, photo gallery, countdown, and guestbook. Page content lives in `src/data/weddingData.ts`.

## Run locally

**Prerequisites:** Node.js 22

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`

Open http://localhost:3000. Other devices on your network can use the Network address printed in the terminal.

## Publish on GitHub Pages

1. Push this project to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` or `master`. The workflow in `.github/workflows/pages.yml` builds the site and publishes it.

The site address appears on the Actions run when the deploy job finishes. A repository named `username.github.io` is served from the domain root. Any other repository name is served from `https://username.github.io/repository-name/`.
