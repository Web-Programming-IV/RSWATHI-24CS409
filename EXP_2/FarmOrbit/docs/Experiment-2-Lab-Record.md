# Experiment 2: Building REST APIs with Express.js and MongoDB

## 1. EXPERIMENT TITLE

Building REST APIs with Express.js and MongoDB for FarmOrbit.

## 2. AIM

To develop RESTful APIs using Express.js, connect the server to MongoDB Atlas with Mongoose, and implement validated create, read, update, and delete operations for agricultural machinery and booking records.

## 3. ALGORITHM

1. Create a separate Node.js server project and install Express, Mongoose, dotenv, and CORS.
2. Store the MongoDB Atlas URI and server port in the server's local `.env` file; keep that file out of Git.
3. Configure Mongoose to connect to the `FarmOrbit` database and report connection state.
4. Define Machinery and Booking schemas with required fields, enumerations, and validation rules.
5. Configure Express JSON parsing, CORS, the health endpoint, API routers, and centralized error handling.
6. Implement Machinery create, list, get-by-ID, update, delete, category-filter, and name-search handlers.
7. Implement Booking create, list, get-by-ID, update, and delete handlers.
8. For a booking, load the selected Machinery document and calculate `totalCost` on the server from its hourly price and requested rental hours.
9. Reject malformed ObjectIds, invalid fields, unsupported request properties, and requests made while MongoDB is disconnected.
10. Start the server, verify the health endpoint reports a connected database, and run the Postman collection in order.

## 4. PROGRAM

The complete, runnable program is organized into these source files. Open each linked file for its full JavaScript source; the files together are the Experiment 2 program.

### Express application, MongoDB setup, routes, and middleware

- [server.js](../server/server.js) — Express setup, health endpoint, route mounting, and server startup.
- [database.js](../server/config/database.js) — Atlas connection and connection-status reporting.
- [machineryRoutes.js](../server/routes/machineryRoutes.js) and [bookingRoutes.js](../server/routes/bookingRoutes.js) — REST route definitions.
- [errorHandler.js](../server/middleware/errorHandler.js), [databaseReady.js](../server/middleware/databaseReady.js), [validateObjectId.js](../server/middleware/validateObjectId.js), [asyncHandler.js](../server/middleware/asyncHandler.js), and [notFound.js](../server/middleware/notFound.js) — request and error handling.

### Mongoose models and API controllers

- [Machinery.js](../server/models/Machinery.js) and [Booking.js](../server/models/Booking.js) — data structures, timestamps, and validation.
- [machineryController.js](../server/controllers/machineryController.js) — machinery CRUD, category filtering, and case-insensitive search.
- [bookingController.js](../server/controllers/bookingController.js) — booking CRUD and server-calculated rental costs.
- [requestBody.js](../server/utils/requestBody.js) and [createHttpError.js](../server/middleware/createHttpError.js) — shared request and HTTP error helpers.

### API test program

- [FarmOrbit-Experiment-2.postman_collection.json](./FarmOrbit-Experiment-2.postman_collection.json) — importable Postman requests with expected-status tests.
- [Postman-API-Test-Cases.md](./Postman-API-Test-Cases.md) — request URLs, headers, bodies, expected results, and step-by-step instructions.

## 5. RESULT

The Experiment 2 Express API was connected to the `FarmOrbit` MongoDB Atlas database. Machinery and Booking create, read, update, and delete operations, category filtering, case-insensitive search, server-side booking-cost calculation, and validation responses were verified. The Postman collection completed all 13 requests and assertions with zero failures; temporary test records were deleted. Backend syntax and schema checks, the standalone client build, and dependency audits also passed.
