# FarmOrbit - Experiment 4: User Authentication with JWT

This experiment adds secure registration and login APIs to the FarmOrbit MERN project using Express.js, MongoDB, Mongoose, bcryptjs and JSON Web Tokens.

## Technology

- Node.js 20+
- Express.js
- MongoDB Atlas
- Mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- CORS

## Folder structure

```text
EXP_4/FarmOrbit/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── roleMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── dashboardRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── docs/
│   └── Experiment-4-Lab-Record.md
└── README.md
```

## Beginner setup

Open `EXP_4/FarmOrbit/server` in VS Code.

```powershell
cd D:\MERNWEB\RSWATHI-24CS409\EXP_4\FarmOrbit\server
npm install
Copy-Item .env.example .env
npm run dev
```

Replace the placeholder values in `.env`. Never commit `.env`.

Generate a secure JWT secret using Node.js:

```powershell
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Copy the generated value into `JWT_SECRET`.

## MongoDB Atlas setup

1. Create or open a MongoDB Atlas project.
2. Create a database user.
3. Allow the required network IP address.
4. Obtain the connection string.
5. Replace `<username>`, `<password>` and `<cluster>` in `MONGODB_URI`.
6. Restart the server after changing `.env`.

The server uses the `FarmOrbit` database and creates a separate `users` collection when the first registered user is saved.

## Start server

```powershell
npm run dev
```

Default URL: `http://localhost:5004`

## API endpoints

| Method | URL | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Check server/database status |
| POST | `/api/auth/register` | Public | Register a Farmer or Machinery Owner |
| POST | `/api/auth/login` | Public | Login and receive a JWT |
| GET | `/api/auth/profile` | Bearer token | Get authenticated user profile |
| GET | `/api/farmer/dashboard` | Farmer token | Farmer demonstration route |
| GET | `/api/owner/dashboard` | Owner token | Machinery Owner demonstration route |

## Registration example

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

## Login example

```json
{
  "email": "ravi@gmail.com",
  "password": "FarmOrbit@123"
}
```

Copy the `token` value from the login response. In Postman, open **Authorization**, select **Bearer Token**, and paste the token.

## JWT authentication

A JWT is a signed string containing a payload, a signature and an expiration. FarmOrbit signs the token with `JWT_SECRET` and includes the user ID and role. Encoding only changes representation. Signing proves the token was created by the server and detects tampering.

The server reads `Authorization: Bearer <token>`, verifies it, attaches `request.user`, and then applies the role middleware. JWT logout is demonstrated by deleting the token from the frontend or Postman environment. JWTs are stateless, so deleting the token does not require a server-side blacklist. A valid token stops working after its expiration, and the user must login again.

The JWT secret must never be placed in React or committed to GitHub.

## HTTP status codes

- 200 - Success
- 201 - Registration success
- 400 - Invalid input or JSON
- 401 - Missing, invalid or expired token
- 403 - Authenticated user has an unauthorized role
- 404 - User or route not found
- 409 - Duplicate email
- 500 - Internal server error
- 503 - Database unavailable
