import { useEffect, useState } from "react";
import { NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Bell, CalendarCheck, ChartNoAxesCombined, Grid2X2, Leaf, MapPin, Menu, Search, Tractor, Users, WalletCards, Wrench, X } from "lucide-react";
import FarmerPages from "../pages/farmer/FarmerPages.jsx";
import { FormFeedback } from "../components/FieldFeedback.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import "../styles/dashboard.css";

const links = [
  ["/farmer/dashboard", Grid2X2, "Dashboard"],
  ["/farmer/machinery", Tractor, "Find Machinery"],
  ["/farmer/bookings", CalendarCheck, "My Bookings"],
  ["/farmer/recommendations", Leaf, "Recommendations"],
  ["/farmer/group-rentals", Users, "Group Rentals"],
  ["/farmer/operators", Wrench, "Find Operators"],
  ["/farmer/transport", MapPin, "Transport"],
  ["/farmer/cost-estimator", WalletCards, "Cost Estimator"],
  ["/farmer/notifications", Bell, "Notifications"],
  ["/farmer/profile", ChartNoAxesCombined, "Profile"]
];

export default function FarmerLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { logout, notice, clearNotice, user } = useAuth();
  const initials = user?.fullName.split(/\s+/).slice(0, 2).map((part) => part[0]).join("") || "FO";
  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    if (!notice) return undefined;
    const timer = window.setTimeout(clearNotice, 5000);
    return () => window.clearTimeout(timer);
  }, [notice, clearNotice]);

  return (
    <div className="dashboard-shell">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand"><NavLink to="/" className="brand">Farm<span>Orbit</span></NavLink><button className="sidebar-close" onClick={() => setOpen(false)}><X size={20} /></button></div>
        <p className="role-label">FARMER WORKSPACE</p>
        <nav>{links.map(([to, Icon, label]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? "side-link active" : "side-link"}><Icon size={18} /><span>{label}</span></NavLink>)}</nav>
        <NavLink className="logout-link" onClick={logout} to="/login">Sign out</NavLink>
      </aside>
      {open && <button aria-label="Close menu" className="sidebar-overlay" onClick={() => setOpen(false)} />}
      <div className="dashboard-main">
        <header className="topbar"><button className="menu-button" onClick={() => setOpen(true)}><Menu size={21} /></button><div className="topbar-search"><Search size={17} /><span>Search FarmOrbit</span></div><NavLink className="topbar-icon" to="/farmer/notifications"><Bell size={19} /><span className="notification-dot" /></NavLink><div aria-label={user?.fullName || "Farmer"} className="avatar">{initials}</div></header>
        <main className="dashboard-content">{notice && <FormFeedback kind="success" message={notice} />}<Routes><Route path="/" element={<Navigate to="dashboard" replace />} /><Route path="*" element={<FarmerPages />} /></Routes></main>
      </div>
    </div>
  );
}
