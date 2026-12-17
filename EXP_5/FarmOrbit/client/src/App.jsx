import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import FarmerLayout from "./layouts/FarmerLayout.jsx";
import OwnerLayout from "./layouts/OwnerLayout.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import "./styles/public-global.css";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <Footer />
          </>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/farmer/*"
        element={
          <ProtectedRoute role="Farmer">
            <FarmerLayout />
          </ProtectedRoute>
        }
      />
      <Route
        path="/owner/*"
        element={
          <ProtectedRoute role="Machinery Owner">
            <OwnerLayout />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
