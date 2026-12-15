# FarmOrbit — Experiment 1

FarmOrbit is an agricultural machinery-sharing web application concept. This experiment introduces the MERN stack by creating a responsive React frontend and a separate Express server.

> Login and registration are frontend demonstrations only. No account data is saved, and there is no real authentication or MongoDB connection in Experiment 1.

## Technologies

- React and JavaScript (ES modules)
- Vite
- React Router DOM
- HTML5 and regular CSS3
- Node.js and Express
- CORS middleware

## Project structure

```text
FarmOrbit/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── styles/
│   ├── index.html
│   └── package.json
├── server/
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## Requirements

Install Node.js (LTS) from [nodejs.org](https://nodejs.org/). npm is included with Node.js. Check the installation in a VS Code terminal:

```powershell
node --version
npm --version
```

## Install and run

Open the repository folder in VS Code. The following commands assume the terminal starts in the repository root, next to `EXP_1`.

### 1. Start the React frontend

Open a terminal in VS Code and run:

```powershell
cd ".\EXP_1\FarmOrbit\client"
npm install
npm run dev
```

Open the Vite URL printed in the terminal, usually <http://localhost:5173>.

### 2. Start the Express backend

Open a **second** VS Code terminal and run:

```powershell
cd ".\EXP_1\FarmOrbit\server"
npm install
npm run dev
```

The API runs independently at <http://localhost:5000>. Visit <http://localhost:5000/api/health> to see its JSON health response. Stop either server with `Ctrl+C` in its terminal.

## Pages and checks

- Landing page: <http://localhost:5173/>
- Login: <http://localhost:5173/login>
- Registration: <http://localhost:5173/register>
- Backend health: <http://localhost:5000/api/health>

On the landing page, use the navigation and calls to action to visit the forms. On Login, switch between Farmer and Machinery Owner, try submitting empty or invalid fields, and use the password visibility control. On Registration, try missing fields, an invalid email, a password shorter than eight characters, and mismatched passwords; then enter valid details to see the demo success message. No submitted details are sent to the server or stored.

## Main files

- `client/src/main.jsx` mounts the React application and enables browser routing.
- `client/src/App.jsx` connects the three page routes.
- `client/src/components/Navbar.jsx` and `Footer.jsx` provide reusable site navigation and footer.
- `client/src/pages/Home.jsx`, `Login.jsx`, and `Register.jsx` contain the page content and form behavior.
- `client/src/styles/` contains the global and page-specific responsive styles.
- `server/server.js` configures Express and serves `GET /api/health`.

## Push only Experiment 1

From the repository root, inspect the changes first:

```powershell
git status --short
git add -- "EXP_1/FarmOrbit"
git status --short
git commit -m "Add FarmOrbit Experiment 1 web application"
git push
```

These commands stage only the `EXP_1/FarmOrbit` folder. Review the staged changes before committing. No push has been performed.
