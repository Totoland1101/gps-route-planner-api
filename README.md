# GPS Route Planner API

REST API that stores saved routes for the [GPS Route Planner web app](https://github.com/Totoland1101/gps-route-planner-web). Each route has a name, a description and its points, kept as JSON in PostgreSQL. I built it as a take-home test.

## Built with

Node.js, Express, Sequelize, PostgreSQL

## Run it

You need Node.js and a PostgreSQL database.

```bash
npm install
cp .env.example .env      # fill in your database details
npm run migration-up      # creates the customer_saved_location table
npm run dev               # http://localhost:4004
```

`npm run migration-down` undoes the last migration.

## Endpoints

| Method | Path | What it does |
|---|---|---|
| `GET` | `/api/v1/place` | List saved routes |
| `POST` | `/api/v1/place/create/saved` | Save a route |
| `DELETE` | `/api/v1/place/:id` | Delete a route |

Save a route:

```bash
curl -X POST http://localhost:4004/api/v1/place/create/saved \
  -H "Content-Type: application/json" \
  -d '{
    "routeName": "Home to office",
    "description": "Morning commute",
    "geoLocation": [
      { "place": "Lumphini Park", "lat": 13.7307, "lng": 100.5418 },
      { "place": "Victory Monument", "lat": 13.7649, "lng": 100.5383 }
    ]
  }'
```

Every response has the same shape:

```json
{ "statusCode": 200, "isSuccess": true, "message": "Get saved place was success.", "result": [] }
```

## Structure

```
index.js          starts the server
config/           database settings, read from .env
migrations/       table definitions
models/           Sequelize models
src/router/v1/    routes
src/handler/v1/   request and response
src/service/      database work, inside transactions when saving
```
