# Postman Testing Instructions

Base URL: `http://localhost:5004`

Set a Postman collection variable named `baseUrl` to `http://localhost:5004`. Set `farmerToken` and `ownerToken` after login.

## 1. Register Farmer

- Method: `POST`
- URL: `{{baseUrl}}/api/auth/register`
- Body:

```json
{
  "fullName": "Ravi Kumar",
  "email": "ravi@gmail.com",
  "password": "FarmOrbit@123",
  "role": "Farmer",
  "phoneNumber": "9876543210",
  "location": "Tenkasi"
}
```

Expected: `201` with safe user data and a token.

## 2. Register Machinery Owner

Use the same endpoint with `"role": "Machinery Owner"` and a different email.

Expected: `201`.

## 3. Duplicate registration

Submit the first Farmer details again.

Expected: `409`.

## 4. Invalid role

Set `"role": "Admin"`.

Expected: `400`.

## 5. Correct login

- Method: `POST`
- URL: `{{baseUrl}}/api/auth/login`
- Body:

```json
{
  "email": "ravi@gmail.com",
  "password": "FarmOrbit@123"
}
```

Expected: `200`. Copy `token` into `farmerToken`.

## 6. Incorrect password

Login with the same email and a wrong password.

Expected: `401`.

## 7. Unregistered email

Login with an email that does not exist.

Expected: `401`.

## 8. Profile without token

- Method: `GET`
- URL: `{{baseUrl}}/api/auth/profile`
- Headers: none

Expected: `401`.

## 9. Profile with token

Select **Bearer Token** and use `farmerToken`.

Expected: `200`.

## 10. Farmer dashboard with Farmer token

- Method: `GET`
- URL: `{{baseUrl}}/api/farmer/dashboard`
- Authorization: Bearer `farmerToken`

Expected: `200`.

## 11. Owner dashboard with Owner token

Use `ownerToken`.

Expected: `200`.

## 12. Owner dashboard with Farmer token

Use `farmerToken`.

Expected: `403`.

## 13. Farmer dashboard with Owner token

Use `ownerToken`.

Expected: `403`.

## 14. Invalid token

Use `Bearer invalid-token`.

Expected: `401`.

## 15. Expired token

Create or obtain a token with an already expired payload or wait until `JWT_EXPIRES_IN` elapses.

Expected: `401` with an expiration message.
