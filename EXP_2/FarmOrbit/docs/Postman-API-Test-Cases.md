# FarmOrbit Experiment 2 — Postman API Test Cases

## Before testing

1. Configure a valid MongoDB Atlas URI in `server/.env`.
2. Start the API with `npm run dev` from `EXP_2\FarmOrbit\server`.
3. In Postman, import `FarmOrbit-Experiment-2.postman_collection.json` from this folder.
4. Confirm the collection variable `baseUrl` is `http://localhost:5000`.
5. Run the requests in the order below. The collection stores the IDs returned by the create requests.

For JSON requests, use the `Content-Type: application/json` header. The Postman collection already sets this header on requests with bodies.

## Test sequence

### 1. Health check

- **Method and URL:** `GET http://localhost:5000/api/health`
- **Body:** none
- **Expected:** HTTP `200`; JSON has `success: true`, `server: "running"`, and database status `"connected"`.
- If Atlas is not connected, the health endpoint returns HTTP `503` and reports the database state instead of claiming success.

### 2. Add machinery

- **Method and URL:** `POST http://localhost:5000/api/machinery`
- **Header:** `Content-Type: application/json`
- **Body:**

```json
{
  "machineryName": "Greenfield Tractor",
  "category": "Tractor",
  "description": "A well-maintained 55 HP tractor suitable for ploughing and hauling.",
  "rentalPricePerHour": 75,
  "location": "Greenfield Farm, Iowa",
  "availability": "Available",
  "ownerName": "Alex Morgan",
  "contactNumber": "+1 555 0100",
  "imageUrl": "https://example.com/greenfield-tractor.jpg"
}
```

- **Expected:** HTTP `201`, `success: true`, a Machinery record in `data`, and generated `_id`, `createdAt`, and `updatedAt` values. The collection saves `_id` as `machineryId`.

### 3. Get all machinery

- **Method and URL:** `GET http://localhost:5000/api/machinery`
- **Body:** none
- **Expected:** HTTP `200`, `data` is an array, and `count` is the number of returned records.

### 4. Get machinery by ID

- **Method and URL:** `GET http://localhost:5000/api/machinery/{{machineryId}}`
- **Body:** none
- **Expected:** HTTP `200` and the created record in `data`.

### 5. Filter machinery by category

- **Method and URL:** `GET http://localhost:5000/api/machinery/category/Tractor`
- **Body:** none
- **Expected:** HTTP `200`; every record in `data` has category `Tractor`. Category matching is case-insensitive.

### 6. Search machinery by name

- **Method and URL:** `GET http://localhost:5000/api/machinery/search?name=tractor`
- **Body:** none
- **Expected:** HTTP `200`; the result includes `Greenfield Tractor` because the name search is case-insensitive.

### 7. Create a booking

- **Method and URL:** `POST http://localhost:5000/api/bookings`
- **Header:** `Content-Type: application/json`
- **Body:**

```json
{
  "machineryId": "{{machineryId}}",
  "farmerName": "Maya Singh",
  "farmerEmail": "maya@example.com",
  "bookingDate": "2030-01-15T10:00:00.000Z",
  "rentalHours": 2
}
```

- **Expected:** HTTP `201`, `bookingStatus: "Pending"`, machinery name copied from the database, and `totalCost: 150` (2 hours × 75 per hour). Do not send `totalCost`; the API rejects client-supplied values. The collection saves the new `_id` as `bookingId`.

### 8. Get all bookings

- **Method and URL:** `GET http://localhost:5000/api/bookings`
- **Body:** none
- **Expected:** HTTP `200`, `data` is an array, and `count` is the number of returned records.

### 9. Get booking by ID

- **Method and URL:** `GET http://localhost:5000/api/bookings/{{bookingId}}`
- **Body:** none
- **Expected:** HTTP `200` and the created booking in `data`.

### 10. Update booking

- **Method and URL:** `PUT http://localhost:5000/api/bookings/{{bookingId}}`
- **Header:** `Content-Type: application/json`
- **Body:**

```json
{
  "bookingStatus": "Approved"
}
```

- **Expected:** HTTP `200` and `data.bookingStatus` is `Approved`.

### 11. Update machinery

- **Method and URL:** `PUT http://localhost:5000/api/machinery/{{machineryId}}`
- **Header:** `Content-Type: application/json`
- **Body:**

```json
{
  "rentalPricePerHour": 85,
  "location": "North Field, Greenfield Farm"
}
```

- **Expected:** HTTP `200`; the returned Machinery record contains the updated price and location.

### 12. Delete booking

- **Method and URL:** `DELETE http://localhost:5000/api/bookings/{{bookingId}}`
- **Body:** none
- **Expected:** HTTP `200` and a successful deletion message.

### 13. Delete machinery

- **Method and URL:** `DELETE http://localhost:5000/api/machinery/{{machineryId}}`
- **Body:** none
- **Expected:** HTTP `200` and a successful deletion message.

## Extra validation checks

These are useful additional requests after the main sequence:

- Send `POST /api/machinery` with a category not in the allowed list; expect HTTP `400` with validation details.
- Send a booking with `"totalCost": 1`; expect HTTP `400` explaining that total cost is calculated by the server.
- Send a request using `/api/machinery/not-an-object-id`; expect HTTP `400`.
- Request a valid-looking but nonexistent ObjectId; expect HTTP `404`.
- Send malformed JSON; expect HTTP `400`.
- Stop MongoDB connectivity and call `/api/health`; expect HTTP `503` and a non-connected database state.

The collection has assertions for the expected success status codes and checks the calculated booking total.
