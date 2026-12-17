# Experiment 5: Form Validation and Error Handling in React

## Aim

Implement client-side validation and clear error handling for the FarmOrbit React frontend, and connect registration, login, machinery, inventory, and booking workflows to the existing Experiment 2 and Experiment 4 APIs.

## Learning Outcomes

- Validate authentication and application forms in React.
- Display accessible inline field and form-level feedback.
- Manage loading, success, and API error states.
- Preserve JWT sessions and enforce role-gated routes.
- Integrate existing REST APIs without changing their schemas.
- Build and test a complete React application.

## Implementation Summary

EXP_5 extends the Experiment 3 React interface and uses the existing Experiment 2 machinery/booking API and Experiment 4 authentication API.

### Authentication

- Registration validates name, email, role, Indian mobile number, location, password strength, and password confirmation.
- Login validates email and password.
- Login verifies that the selected role matches the authenticated account role.
- Registration and login use the JWT returned by the authentication API.
- Sessions can use session storage or persistent local storage according to the "Remember me" option.
- Reload verifies the JWT with the authentication profile endpoint.
- Protected routes redirect unauthorized roles to their correct dashboard.

### Machinery and Bookings

- Machinery is loaded from `GET /api/machinery`.
- Machinery details, inventory editing, availability updates, and deletion use the Experiment 2 API.
- Machinery creation validates the existing API fields and availability values.
- Booking requests validate the date and rental hours before calling `POST /api/bookings`.
- The server calculates `totalCost`; the client does not send or calculate it.

### Error Handling

The application distinguishes validation, network, duplicate account, unauthorized, unavailable service, loading, and success states. Inline feedback is linked to inputs with `aria-describedby` and `aria-invalid`.

## API Configuration

Create `client/.env` from `client/.env.example`:

```env
VITE_AUTH_API_URL=http://localhost:5004
VITE_FARMORBIT_API_URL=http://localhost:5000
```

Do not place database credentials or JWT signing secrets in Vite environment variables.

## Test Cases

| Case | Input/Action | Expected Result |
|---|---|---|
| Invalid registration | Empty fields or malformed email/mobile | Inline validation errors are shown |
| Weak password | Password shorter than 8 characters or missing complexity | Password error is shown |
| Password mismatch | Confirmation differs from password | Confirmation error is shown |
| Valid registration | Complete valid Farmer or Owner details | Account is created and dashboard opens |
| Duplicate registration | Existing email | HTTP 409 duplicate-account feedback |
| Invalid login | Wrong or malformed credentials | Validation or invalid-login feedback |
| Role mismatch | Login with a role different from the account | Login is rejected with role mismatch feedback |
| Session reload | Reload while signed in | Profile endpoint restores the user session |
| Unauthorized route | Farmer opens Owner route | Redirected to Farmer dashboard |
| Machinery validation | Missing fields or invalid price/status | Inline validation feedback |
| Machinery CRUD | Create, edit, update, or delete inventory | API success updates the visible inventory |
| Past booking date | Date earlier than today | Booking date validation error |
| Valid booking | Valid machinery, date, and hours | Server calculates cost and request is recorded |
| API unavailable | Stop the required server | Friendly connection error is shown |

## Commands

```powershell
Set-Location 'D:\MERNWEB\RSWATHI-24CS409\EXP_5\FarmOrbit\client'
npm install
npm test
npm run build
npm run dev
```

## API Limitations

- Experiment 2 machinery and booking routes do not enforce JWT authorization.
- The booking list endpoint is not scoped to the authenticated farmer.
- EXP_5 therefore keeps newly created bookings in the current application session.
- Booking approval and several dashboard modules remain demonstration workflows from earlier experiments.
