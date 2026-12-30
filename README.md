# Midnight Memory Bag

## Run locally

Install the frontend dependencies and start Vite:

```sh
cd frontend
npm install
npm run dev
```

To run the API, install dependencies in `backend`, copy `backend/.env.example` to
`backend/.env`, and set `MONGODB_URI` to a MongoDB connection string before
starting the service with `npm start`.

## Deploy

Before the first deployment, open the repository's **Settings → Pages** and set
the build and deployment source to **GitHub Actions**. Then the frontend deploys
from pushes to `main` using `.github/workflows/deploy-pages.yml`. The Pages site
URL is:

`https://isugithub.github.io/Midnight-Memory-Bag-2027-New-Year-Wish-/`

The Express API must be hosted separately because GitHub Pages only serves
static files. To deploy it on Railway:

1. Create a Railway service from this GitHub repository and set its root
   directory to `/backend`.
2. Add `MONGODB_URI` using a rotated MongoDB credential and set `FRONTEND_URL`
   to the Pages URL above. Railway provides `PORT`.
3. Generate a public Railway domain for the API.
4. Add a repository Actions variable named `VITE_API_URL` with the Railway API
   base URL ending in `/api`. Push a frontend change or run the Pages workflow
   manually to rebuild the frontend with that URL.

Never commit `.env` files or database credentials.
