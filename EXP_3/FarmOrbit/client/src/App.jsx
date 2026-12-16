import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import FarmerLayout from "./layouts/FarmerLayout.jsx";
import OwnerLayout from "./layouts/OwnerLayout.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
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
      <Route path="/farmer/*" element={<FarmerLayout />} />
      <Route path="/owner/*" element={<OwnerLayout />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
