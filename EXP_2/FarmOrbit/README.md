# FarmOrbit — Experiment 2

Experiment 2 adds an Express REST API and MongoDB Atlas persistence to the FarmOrbit project. The React client is a copy of Experiment 1 and remains independent; it does not call this API in this experiment.

> **Database setup required:** a real MongoDB Atlas URI is not included. Add your own URI to the ignored `server/.env` file before expecting MongoDB CRUD requests to work. Never paste the URI into source code or commit it.

## Technologies

- Node.js and Express
- MongoDB Atlas and Mongoose
- dotenv for local environment variables
- CORS and JSON middleware
- React, Vite, and React Router DOM (unchanged, standalone client)
- Postman collection for API checks

## Folder structure

```text
FarmOrbit/
├── client/                         # Experiment 1 UI, not connected to the API
├── docs/
│   ├── Experiment-2-Lab-Record.md
│   ├── FarmOrbit-Experiment-2.postman_collection.json
│   └── Postman-API-Test-Cases.md
├── server/
│   ├── config/database.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env                        # Local only; ignored by Git
│   ├── .env.example                # Safe template; no credentials
│   ├── package.json
│   └── server.js
└── .gitignore
```

## Requirements

Install Node.js 20.19 or newer (npm is included), MongoDB Atlas access, and Postman. Verify Node.js and npm in a VS Code terminal:

```powershell
node --version
npm --version
```

## Configure MongoDB Atlas

1. Sign in to MongoDB Atlas and create a free shared cluster.
2. In **Database Access**, create a database user and save its password privately.
3. In **Network Access**, add your current IP address. Avoid opening access to every IP unless you understand the risk.
4. Choose **Connect → Drivers → Node.js**, copy the connection string, and replace the username, password, and cluster host with your Atlas values.
5. Open `server/.env` and set `MONGODB_URI` to that connection string. Keep the database path as `FarmOrbit` or let this server select that database. URL-encode special characters in the database password.
6. Save the file. The `.env` file is ignored by Git; do not share or commit it.

Example format only—do not use these placeholder values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/FarmOrbit?retryWrites=true&w=majority
```

The same safe template is in `server/.env.example`. Your local `server/.env` must contain a valid URI; without one, the server starts but the health endpoint reports a disconnected database and data routes return HTTP 503. Atlas creates the visible `FarmOrbit` database and its collections when the first document is successfully inserted.

## Install and run

Open the repository folder in VS Code. These commands assume the terminal starts in the repository root.

### Start the Express API

Open one terminal:

```powershell
cd ".\EXP_2\FarmOrbit\server"
npm install
npm run dev
```

The server listens at <http://localhost:5000>. After Atlas connects, open <http://localhost:5000/api/health>; expect HTTP 200 and `"database":{"name":"FarmOrbit","status":"connected"}`. If it reports HTTP 503, read the terminal message, check the URI and Atlas network access, and restart the server.

### Run the standalone React client (optional)

The client is not integrated with the backend in Experiment 2. Open a second terminal:

```powershell
cd ".\EXP_2\FarmOrbit\client"
npm install
npm run dev
```

Open the Vite URL printed in the terminal, usually <http://localhost:5173>. Client pages are `/`, `/login`, and `/register`.

Stop either development server with `Ctrl+C` in its terminal.

## API endpoints

All data endpoints require an active MongoDB connection. Send JSON requests with the `Content-Type: application/json` header.

| Method | URL | Purpose |
|---|---|---|
| GET | `/api/health` | Server and database status |
| POST | `/api/machinery` | Create machinery |
| GET | `/api/machinery` | List machinery |
| GET | `/api/machinery/:id` | Get machinery by ObjectId |
| PUT | `/api/machinery/:id` | Update allowed machinery fields |
| DELETE | `/api/machinery/:id` | Delete machinery |
| GET | `/api/machinery/category/:category` | Filter by category (case-insensitive) |
| GET | `/api/machinery/search?name=tractor` | Search machinery name (case-insensitive) |
| POST | `/api/bookings` | Create a booking request |
| GET | `/api/bookings` | List bookings |
| GET | `/api/bookings/:id` | Get booking by ObjectId |
| PUT | `/api/bookings/:id` | Update booking details or status |
| DELETE | `/api/bookings/:id` | Delete a booking |

Booking `totalCost` is calculated by the server from the stored machinery hourly price and requested hours. Do not send `totalCost` in a booking request. No payment, authentication, or automatic machinery allocation is implemented.

## Test with Postman

Import `docs/FarmOrbit-Experiment-2.postman_collection.json` in Postman. The collection sets `baseUrl` to `http://localhost:5000` and saves created machinery and booking IDs automatically. Run the requests in order; the create requests must succeed before ID-dependent requests.

For detailed request bodies, headers, expected responses, and validation examples, see [Postman-API-Test-Cases.md](./docs/Postman-API-Test-Cases.md).

## Lab record

The academic observation follows the required five-part format in [Experiment-2-Lab-Record.md](./docs/Experiment-2-Lab-Record.md). The result section is transparent about Atlas verification: CRUD is not reported as successfully tested until a real Atlas connection is configured and the Postman checks pass.

## Source overview

- `server/server.js` builds the Express application and health route.
- `server/config/database.js` connects Mongoose to the `FarmOrbit` database.
- `server/models/` defines the validated Machinery and Booking schemas.
- `server/controllers/` implements CRUD, search, filtering, and server-side booking-cost calculations.
- `server/routes/` maps the REST endpoints.
- `server/middleware/` handles database readiness, ObjectIds, async errors, 404s, and JSON errors.

No `.env` credentials or `node_modules` folders should be added to Git. Push only `EXP_2` after reviewing the staged file list.
