# Deploy the Portfolio Builder

Deploy the React frontend to Vercel and the Express API to Render. MongoDB Atlas hosts the database. Connect this GitHub repository to both services; they will deploy independently from their own folders.

## 1. Deploy the API to Render

In Render, create **New > Web Service** and connect this repository. Use these settings:

| Setting | Value |
| --- | --- |
| Root Directory | `server` |
| Runtime | Node |
| Build Command | `npm install` |
| Start Command | `npm start` |

Add these environment variables in the Render service settings:

| Name | Value |
| --- | --- |
| `MONGO_URI` | Your MongoDB Atlas connection string, including the database name |
| `JWT_SECRET` | A long, random secret; generate a different value from any local secret |
| `JWT_EXPIRES_IN` | `7d` (optional; this is the server default) |

Render provides `PORT` automatically. Do not set it unless Render specifically requires it. After the first deploy, copy the service URL, for example `https://your-api-name.onrender.com`. The API health URL should be `https://your-api-name.onrender.com/api/health`.

In MongoDB Atlas, create a database user and allow connections from Render. Render's outbound addresses depend on its region and plan; use the current outbound IP ranges shown in your Render service settings where possible. Atlas network access must permit the Render service to connect.

## 2. Deploy the frontend to Vercel

In Vercel, create a project and import this same repository. Set:

| Setting | Value |
| --- | --- |
| Root Directory | `client` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Add this Vercel environment variable for **Production** (and Preview too, if you use preview deployments):

| Name | Value |
| --- | --- |
| `VITE_API_URL` | Your Render URL plus `/api`, e.g. `https://your-api-name.onrender.com/api` |

Deploy the project and copy its Vercel URL, for example `https://your-portfolio.vercel.app`. The `client/vercel.json` rewrite keeps direct loads and refreshes working for routes such as `/portfolio/username`.

## 3. Check the deployment

1. Open `https://your-api-name.onrender.com/api/health`; expect a JSON health message.
2. Open the Vercel URL and try registration/login.
3. Open a public portfolio at `https://your-portfolio.vercel.app/portfolio/username` and refresh the page.
4. If the browser reports a network or CORS error, confirm `VITE_API_URL` has the Render host and `/api`, then redeploy Vercel so the build includes the variable.

## Local development

1. Create `server/.env` from `server/.env.example` and set `MONGO_URI` and a long random `JWT_SECRET`.
2. In one terminal, run `cd server` then `npm run dev`.
3. In another terminal, run `cd client` then `npm run dev`.
4. Open `http://localhost:5173`. Vite proxies `/api` requests to `http://localhost:5000` locally.

Never commit `.env` files, database credentials, or production secrets.
