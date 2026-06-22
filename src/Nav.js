import { PAGES } from "./data.js";

export function Sidebar({ page, navigate }) {
  return (
    <nav className="sidebar">
      <span className="sidebar-logo">AS</span>
      {PAGES.map(p => (
        <button
          key={p.id}
          className={`nav-link ${page === p.id ? "active" : ""}`}
          onClick={() => navigate(p.id)}
        >
          <span className="nav-icon">{p.icon}</span>
          <span className="nav-label">{p.label}</span>
        </button>
      ))}
    </nav>
  );
}

export function MobNav({ page, navigate, onAdminClick, isAdmin }) {
  return (
    <nav className="mob-nav">
      {PAGES.map(p => (
        <button
          key={p.id}
          className={`mob-link ${page === p.id ? "active" : ""}`}
          onClick={() => navigate(p.id)}
        >
          <span className="mob-icon">{p.icon}</span>
          <span className="mob-label">{p.label}</span>
        </button>
      ))}
      <button
        className="mob-link"
        onClick={onAdminClick}
        style={{ color: isAdmin ? "var(--gold)" : "#666" }}
      >
        <span className="mob-icon">{isAdmin ? "✏️" : "🔐"}</span>
        <span className="mob-label">Admin</span>
      </button>
    </nav>
  );
}
