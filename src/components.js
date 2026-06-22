import { useState } from "react";
import { ADMIN_PASS } from "./data.js";

/* ─── TOAST ─── */
export function Toast({ msg }) {
  return <div className={`toast ${msg ? "show" : ""}`}>{msg}</div>;
}

/* ─── MODAL ─── */
export function Modal({ title, children, onClose, onSave, saveLabel = "Save" }) {
  return (
    <div className="backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-head">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-foot">
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={onSave}>{saveLabel}</button>
        </div>
      </div>
    </div>
  );
}

/* ─── AUTH GATE ─── */
export function AuthGate({ onAuth, onClose }) {
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);

  const check = () => {
    if (pw === ADMIN_PASS) { setErr(false); onAuth(); }
    else { setErr(true); setPw(""); }
  };

  return (
    <div className="auth-overlay" onClick={e => e.target === e.currentTarget && onClose?.()}>
      <div className="auth-box">
        <div className="lock-icon">🔐</div>
        <h3>Admin Access</h3>
        <p>Enter your password to edit content</p>
        <div className="f-group">
          <input
            className="f-input"
            type="password"
            placeholder="Password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            onKeyDown={e => e.key === "Enter" && check()}
            autoFocus
          />
        </div>
        <button className="btn-primary btn-full" onClick={check}>Unlock</button>
        {err && <div className="auth-err">Incorrect password</div>}
      </div>
    </div>
  );
}
