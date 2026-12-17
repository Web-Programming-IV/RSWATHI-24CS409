import { Link } from "react-router-dom";

export function StatCard({ icon, label, value, detail, tone }) {
  return <article className={`stat-card ${tone || ""}`}><span className="stat-icon">{icon}</span><div><p>{label}</p><strong>{value}</strong>{detail && <small>{detail}</small>}</div></article>;
}

export function StatusBadge({ status }) {
  return <span className={`status-badge status-${String(status).toLowerCase().replaceAll(" ", "-")}`}>{status}</span>;
}

export function PageHeader({ eyebrow, title, text, action, to }) {
  return <header className="page-header"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{text && <p>{text}</p>}</div>{action && <Link className="button" to={to}>{action}</Link>}</header>;
}

export function Modal({ open, title, children, onClose }) {
  if (!open) return null;
  return <div className="modal-backdrop" role="presentation" onMouseDown={onClose}><section className="modal" role="dialog" aria-modal="true" onMouseDown={e => e.stopPropagation()}><header><h2>{title}</h2><button type="button" onClick={onClose}>×</button></header>{children}</section></div>;
}
