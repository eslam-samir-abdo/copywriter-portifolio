import { useState } from "react";
import { Modal } from "./components.js";

const DEF_BIO = "A seasoned Senior Copywriter, Content Manager, and Technical Writer with +6 years of professional experience. I bridge the gap between technical complexity and user understanding, crafting content that resonates, converts, and elevates brands across industries.";

const DEF_INFO = [
  { icon: "🎂", label: "Date of Birth", value: "19th June 1996" },
  { icon: "🌍", label: "Nationality",   value: "Egyptian" },
  { icon: "📍", label: "Location",      value: "Warraq, Giza, Egypt" },
  { icon: "🎓", label: "Education",     value: "Business Administration, Cairo University — 2019" },
  { icon: "💬", label: "Languages",     value: "Arabic (Native) · English (Fluent)" },
  { icon: "💼", label: "Experience",    value: "+6 Years" },
];

export function AboutPage({ data, update, isAdmin, toast }) {
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState({});

  const bio   = data.bio   || DEF_BIO;
  const info  = data.info  || DEF_INFO;
  const certs = data.certificates || [];

  const field = k => ({ value: form[k] || "", onChange: e => setForm(p => ({ ...p, [k]: e.target.value })) });

  /* SAVE BIO */
  const saveBio = () => {
    update(D => { D.bio = form.bio; return D; });
    toast("✓ Saved"); setModal(null);
  };

  /* SAVE CERT */
  const saveCert = () => {
    if (!form.name) return;
    update(D => {
      if (form.id) D.certificates = D.certificates.map(c => c.id === form.id ? form : c);
      else         D.certificates = [...(D.certificates || []), { ...form, id: Date.now() }];
      return D;
    });
    toast("✓ Saved"); setModal(null);
  };

  const delCert = id => {
    if (window.confirm("Delete?")) {
      update(D => { D.certificates = D.certificates.filter(c => c.id !== id); return D; });
      toast("Deleted");
    }
  };

  return (
    <div>
      <div className="page-header">
        <p className="page-eyebrow">Background</p>
        <h1 className="page-title">About Me</h1>
        <div className="page-line" />
      </div>

      <div className="content">

        {/* ── BIO ── */}
        <div className="about-bio-wrap">
          <div className="about-avatar">AS</div>
          <div className="about-bio-body">
            <div className="about-bio-name">Ahmed Samir <span>Abdo</span></div>
            <div className="about-bio-role">Senior Copywriter · Content Manager · Technical Writer</div>
            <p className="about-bio-text">{bio}</p>
            {isAdmin && (
              <button className="btn-ghost btn-sm" style={{ marginTop: 12 }}
                onClick={() => { setForm({ bio }); setModal("bio"); }}>
                Edit Bio
              </button>
            )}
          </div>
        </div>

        {/* ── PERSONAL INFO ── */}
        <div className="about-section">
          <h2 className="about-section-title">Personal Info</h2>
          <div className="info-grid">
            {info.map((item, i) => (
              <div className="info-card" key={i} style={{ animationDelay: `${i * 50}ms` }}>
                <span className="info-icon">{item.icon}</span>
                <div>
                  <div className="info-label">{item.label}</div>
                  <div className="info-value">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CERTIFICATES ── */}
        <div className="about-section">
          <div className="sec-hdr">
            <h2 className="about-section-title" style={{ marginBottom: 0 }}>Certificates</h2>
            {isAdmin && (
              <button className="btn-ghost btn-sm"
                onClick={() => { setForm({}); setModal("cert"); }}>
                + Add
              </button>
            )}
          </div>
          <div className="cert-grid" style={{ marginTop: 20 }}>
            {certs.map((c, i) => (
              <div className="cert-card" key={c.id} style={{ animationDelay: `${i * 50}ms` }}>
                <div className="cert-icon">🎓</div>
                <div className="cert-body">
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                  <div className="cert-date">{c.date}</div>
                </div>
                {isAdmin && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
                    <button className="cert-del" onClick={() => { setForm({ ...c }); setModal("cert"); }}>✎</button>
                    <button className="cert-del" onClick={() => delCert(c.id)}>×</button>
                  </div>
                )}
              </div>
            ))}
            {!certs.length && (
              <p style={{ color: "var(--muted)", fontSize: 14 }}>No certificates added yet.</p>
            )}
          </div>
        </div>

      </div>

      {/* BIO MODAL */}
      {modal === "bio" && (
        <Modal title="Edit Bio" onClose={() => setModal(null)} onSave={saveBio}>
          <div className="f-group">
            <label className="f-label">Bio</label>
            <textarea className="f-input" rows={6} value={form.bio || ""} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))} />
          </div>
        </Modal>
      )}

      {/* CERT MODAL */}
      {modal === "cert" && (
        <Modal title={form.id ? "Edit Certificate" : "Add Certificate"} onClose={() => setModal(null)} onSave={saveCert}>
          <div className="f-group"><label className="f-label">Name</label><input className="f-input" autoFocus {...field("name")} /></div>
          <div className="f-group"><label className="f-label">Issuer</label><input className="f-input" {...field("issuer")} /></div>
          <div className="f-group"><label className="f-label">Date</label><input className="f-input" placeholder="e.g. Jun 2018" {...field("date")} /></div>
        </Modal>
      )}
    </div>
  );
}
