import { useEffect, useState } from "react";
import { NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Bell, CalendarCheck, ChartNoAxesCombined, CircleDollarSign, Grid2X2, Menu, Search, Tractor, Wrench, PackagePlus, Settings, X } from "lucide-react";
import OwnerPages from "../pages/owner/OwnerPages.jsx";
import "../styles/dashboard.css";

const links = [
  ["/owner/dashboard", Grid2X2, "Dashboard"],
  ["/owner/inventory", Tractor, "Inventory"],
  ["/owner/add-machinery", PackagePlus, "Add Machinery"],
  ["/owner/requests", CalendarCheck, "Booking Requests"],
  ["/owner/availability", Settings, "Availability"],
  ["/owner/maintenance", Wrench, "Maintenance"],
  ["/owner/repair-network", Wrench, "Repair Network"],
  ["/owner/earnings", ChartNoAxesCombined, "Earnings"],
  ["/owner/notifications", Bell, "Notifications"],
  ["/owner/profile", CircleDollarSign, "Profile"]
];

export default function OwnerLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <div className="dashboard-shell owner-shell">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}><div className="sidebar-brand"><NavLink to="/" className="brand">Farm<span>Orbit</span></NavLink><button className="sidebar-close" onClick={() => setOpen(false)}><X size={20} /></button></div><p className="role-label">OWNER WORKSPACE</p><nav>{links.map(([to, Icon, label]) => <NavLink key={to} to={to} className={({ isActive }) => isActive ? "side-link active" : "side-link"}><Icon size={18} /><span>{label}</span></NavLink>)}</nav><NavLink className="logout-link" to="/login">Sign out</NavLink></aside>
      {open && <button aria-label="Close menu" className="sidebar-overlay" onClick={() => setOpen(false)} />}
      <div className="dashboard-main"><header className="topbar"><button className="menu-button" onClick={() => setOpen(true)}><Menu size={21} /></button><div className="topbar-search"><Search size={17} /><span>Search inventory</span></div><NavLink className="topbar-icon" to="/owner/notifications"><Bell size={19} /><span className="notification-dot" /></NavLink><div className="avatar owner-avatar">RK</div></header><main className="dashboard-content"><Routes><Route path="/" element={<Navigate to="dashboard" replace />} /><Route path="*" element={<OwnerPages />} /></Routes></main></div>
    </div>
  );
}
