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

Deploy the frontend on Vercel by importing this GitHub repository and setting
the project root directory to `frontend`. Vercel should use the Vite framework,
the `npm run build` build command, and `dist` as the output directory.

The Express API runs separately on Railway:

1. Create a Railway service from this GitHub repository and set its root
   directory to `/backend`.
2. Add `MONGODB_URI` using a rotated MongoDB credential and set `FRONTEND_URL`
   to the Vercel production URL. Railway provides `PORT`.
3. Generate a public Railway domain for the API.
4. Add `VITE_API_URL` to the Vercel project's environment variables using the
   Railway API URL ending in `/api`, then redeploy the frontend.

Never commit `.env` files or database credentials.
