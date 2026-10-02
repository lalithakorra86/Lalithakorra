# Deployment

## Local verification

1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and a long random `JWT_SECRET`.
2. Run `npm install` in both `server/` and `client/`.
3. Start the API with `npm run dev` from `server/`.
4. Start Vite with `npm run dev` from `client/`.
5. Run `npm test` from `server/` and `npm run build` from `client/`.

## Production configuration

Deploy the `server/` and `client/` folders as separate services.

Backend environment variables:

- `PORT`: provider-assigned port when required
- `MONGO_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: long random secret
- `JWT_EXPIRES_IN`: for example `7d`
- `CLIENT_URL`: deployed frontend origin

Frontend environment variable:

- `VITE_API_URL`: deployed backend API origin plus `/api`, for example `https://api.example.com/api`

Set the Atlas network access rule for the deployed backend, then verify `/api/health` and a public `/portfolio/<username>` URL from an incognito browser. Never commit either `.env` file.# Portfolio Builder Deployment

## Local development

1. Create `server/.env` from `server/.env.example` and set `MONGO_URI` and a long random `JWT_SECRET`.
2. Start the API: `cd server` then `npm run dev`.
3. Start the client in a second terminal: `cd client` then `npm run dev`.
4. Open `http://localhost:5173` and verify `/api/health` responds.

## Backend

Deploy the `server/` directory to Render, Railway, or Fly.io.

- Build/install command: `npm install`
- Start command: `npm start`
- Set `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, and `CLIENT_URL` in the host dashboard.
- Use a MongoDB Atlas database and allow the hosting provider to connect to it.

## Frontend

Deploy the `client/` directory to Vercel or Netlify.

- Build command: `npm run build`
- Output directory: `dist`
- Set `VITE_API_URL` to the deployed API URL including `/api`, for example `https://api.example.com/api`.

## Production verification

From a fresh private browser window:

1. Open the deployed frontend without a token.
2. Open `/portfolio/<username>` and confirm the portfolio is public.
3. Submit the contact form as a visitor.
4. Confirm dashboard, profile, project, and skill mutations require authentication.
5. Confirm a second user cannot update or delete another user's resources.

Never commit `.env` files or production secrets. `.gitignore` already excludes `.env`.
