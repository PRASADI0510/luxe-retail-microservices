# Luxe Retail frontend

Copy this `frontend` folder into the project root (next to `docker-compose.yml`).

## Run for development
1. Start the backend: `docker compose up --build`
2. In `frontend/`: `npm install` then `npm run dev`
3. Open http://localhost:5173

## Run with Docker
Add under `services:` in `docker-compose.yml`, with the same indentation as `api-gateway`.
If your services declare `networks:`, give this one the same network.

    frontend:
      build: ./frontend
      ports:
        - "3000:8080"
      depends_on:
        - api-gateway

Then open http://localhost:3000

## First use
The databases start empty unless you seeded them: add a customer and some products first.

## Limits
- The backend has no login, so anyone who can open the app can edit all data. Do not expose it publicly.
- Payments are only recorded as PENDING; there is no payment provider.
- Stock and checkout steps are coordinated by the browser and are not atomic.
