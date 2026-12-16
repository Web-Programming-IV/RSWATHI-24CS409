# Experiment 3: Building the Frontend with React

## 1. Experiment Title

Building the Frontend with React - FarmOrbit Farmer and Machinery Owner Dashboards

## 2. Aim

To develop a complete, responsive React.js frontend for the FarmOrbit agricultural machinery-sharing platform, including separate Farmer and Machinery Owner dashboards, routing, reusable components, sample data and interactive demonstration features.

## 3. Algorithm

1. Create a Vite React project inside the `EXP_3/FarmOrbit` folder.
2. Configure React Router routes for the landing, login and registration pages.
3. Create separate farmer and owner dashboard layouts with sidebar and top navigation.
4. Define realistic machinery, booking, notification and profile sample data.
5. Implement reusable status, statistic, page-header and modal components.
6. Build the farmer pages for discovery, recommendations, bookings, group rentals, operators, transport, cost estimation, notifications and profile.
7. Build the owner pages for inventory, booking requests, availability, maintenance, repair network, earnings and profile.
8. Implement frontend state with React Hooks for filtering, sorting, booking, comparison, approval/rejection, editing and maintenance actions.
9. Apply a responsive green and cream dashboard design using CSS.
10. Build and test all routes in the browser.

## 4. Software Required

- Visual Studio Code
- Node.js and npm
- React.js
- Vite
- React Router DOM
- Recharts
- Lucide React
- Google Chrome or Microsoft Edge

## 5. Program

Main routing is implemented in `src/App.jsx` using React Router. `FarmerLayout.jsx` and `OwnerLayout.jsx` provide separate dashboard navigation shells. `FarmerPages.jsx` implements the farmer routes, including machinery discovery, machinery details, recommendations, bookings, group rentals, operators, transport, cost estimation, notifications and profile. `OwnerPages.jsx` implements inventory, machinery addition, booking requests, availability, maintenance, repair network, earnings, notifications and profile. Sample data is stored in `src/data/sampleData.js`.

The application uses functional components and React `useState`, `useMemo` and `useLocation` Hooks. Recharts renders owner analytics, and Lucide React supplies navigation and dashboard icons.

## 6. Output

The application provides a FarmOrbit landing page, role-based login and registration, a responsive Farmer Dashboard, a responsive Machinery Owner Dashboard, functional route navigation and working frontend demonstration interactions.

## 7. Result

The FarmOrbit Experiment 3 React frontend was successfully implemented with separate role dashboards and sample frontend functionality.

## 8. Date of Submission

16 December 2026
