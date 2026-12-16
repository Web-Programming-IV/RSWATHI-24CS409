# Experiment 4: User Authentication with JWT

## 1. Experiment Title

User Authentication with JWT.

## 2. Aim

To implement secure FarmOrbit user authentication using Express.js, MongoDB, Mongoose, bcryptjs and JSON Web Tokens, including password hashing, user registration, login, token verification and role-based authorization.

## 3. Algorithm

1. Create the Experiment 4 server and configure environment variables.
2. Connect Express.js to MongoDB Atlas using Mongoose.
3. Define a User model containing name, email, hashed password, role and profile details.
4. Restrict roles to `Farmer` and `Machinery Owner`.
5. Hash new passwords with bcrypt before saving a user.
6. Implement the register API to validate input and reject duplicate emails.
7. Implement the login API to find a user and compare bcrypt password hashes.
8. Generate a signed JWT containing the user ID and role.
9. Verify the bearer token using authentication middleware.
10. Authorize Farmer-only and Machinery Owner-only dashboard routes.
11. Provide a protected profile endpoint and suitable JSON errors.
12. Test the APIs using Postman and MongoDB Atlas.

## 4. Software Required

- Visual Studio Code
- Node.js and npm
- Express.js
- MongoDB Atlas
- Mongoose
- Postman
- bcryptjs
- jsonwebtoken
- dotenv

## 5. Program

Important implementation files are:

- `server/models/User.js` defines the FarmOrbit User schema and bcrypt password hook.
- `server/controllers/authController.js` implements registration, login and profile retrieval.
- `server/routes/authRoutes.js` exposes registration and login routes.
- `server/middleware/authMiddleware.js` verifies bearer JWTs.
- `server/middleware/roleMiddleware.js` authorizes the two allowed roles.
- `server/routes/dashboardRoutes.js` protects role-specific demonstration dashboards.
- `server/server.js` configures Express, MongoDB startup, profile routing and error handling.

Registration validates fields and roles, rejects duplicate email addresses and returns a JWT. Login performs a secure bcrypt comparison and returns the same signed token format. Protected requests send `Authorization: Bearer <JWT>`.

## 6. Output

The server provides registration, login, profile and role-specific protected API routes. The implementation also provides an environment template, health endpoint and error responses.

## 7. Result

The FarmOrbit Experiment 4 authentication implementation was created successfully. Runtime database and route testing must use a valid MongoDB Atlas connection and were not invented in this laboratory record.

## 8. Date of Submission

16 December 2026
