# Mini Product Listing

A small product catalog for the Delta Infosoft practical test. It uses Next.js App Router, JavaScript, Tailwind CSS, Zustand and PostgreSQL. It supports name search, a category filter, adding products without a reload, and optional price sorting.

## Run locally

Install Node.js 20.9 or newer and start a PostgreSQL server. The example below assumes a local PostgreSQL user named `postgres`. Adjust the username, password, host and port to match your installation.

```sh
npm ci
cp .env.example .env.local
createdb -h localhost -U postgres product_listing
psql -h localhost -U postgres -d product_listing -v ON_ERROR_STOP=1 -f db/setup.sql
npm run dev
```

Set the actual `DATABASE_URL` in `.env.local` before starting the app. Open `http://localhost:3000`. Run `db/setup.sql` once against a fresh database; it creates one table and inserts ten sample products. Do not commit `.env.local`.

To run the production build locally: `npm run build` then `npm start`.

## API

- `GET /api/products` returns a JSON array, newest IDs first.
- `POST /api/products` accepts `name`, `category`, and `price` as JSON. It returns the inserted row with `201`, or `{ "message": "..." }` with `400` for invalid input.

PostgreSQL stores `price` in `NUMERIC(10,2)`. The driver returns it as a decimal string; the UI converts it to a number for sorting and formats it as INR for display.

## AI use

An AI assistant generated the initial implementation and documentation and ran build and smoke checks. This project was not built without AI assistance.

## What I'd improve with more time

- Add automated tests for validation, filtering, and the add-product flow.
- Normalize category names so differences in capitalization do not create separate categories.
- Add server-side filtering and pagination if the catalog grows.
- Add authentication and authorization before offering write access to a public catalog.

No required feature from the brief is known to be unfinished. Delete, favourites, login and deployment are not included.
