import { useState } from "react";
import { Modal } from "./components.js";

export function ProjectsPage({ data, update, isAdmin, toast, initialTab }) {
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState({});

  const field = k => ({ value: form[k] || "", onChange: e => setForm(p => ({ ...p, [k]: e.target.value })) });

  const saveExp = () => {
    if (!form.title) return;
    update(D => {
      if (form.id) D.experience = D.experience.map(e => e.id === form.id ? form : e);
      else         D.experience = [{ ...form, id: Date.now() }, ...D.experience];
      return D;
    });
    toast("✓ Saved"); setModal(null);
  };

  const delExp = id => {
    if (window.confirm("Delete this experience?")) {
      update(D => { D.experience = D.experience.filter(e => e.id !== id); return D; });
      toast("Deleted");
    }
  };

  return (
    <div>
      <div className="page-header">
        <p className="page-eyebrow">Career Journey</p>
        <h1 className="page-title">Experience</h1>
        <div className="page-line" />
      </div>

      <div className="content">
        {isAdmin && (
          <div style={{ marginBottom: 24 }}>
            <button className="btn-ghost btn-sm" onClick={() => { setForm({}); setModal("add"); }}>
              + Add Experience
            </button>
          </div>
        )}

        <div className="timeline">
          {data.experience.map((e, i) => (
            <div className="exp-item" key={e.id} style={{ animationDelay: `${i * 60}ms` }}>
              <div className="exp-dot" />
              <div className="exp-meta">
                <span className="exp-date">{e.from} — {e.to}</span>
                <span className="exp-loc">📍 {e.location}</span>
              </div>
              <div className="exp-title">{e.title}</div>
              <div className="exp-company">{e.company}</div>
              <div className="exp-desc">{e.desc}</div>
              {isAdmin && (
                <div className="exp-actions">
                  <button className="btn-ghost btn-sm" onClick={() => { setForm({ ...e }); setModal("edit"); }}>Edit</button>
                  <button className="btn-del" onClick={() => delExp(e.id)}>Delete</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {modal && (
        <Modal
          title={modal === "edit" ? "Edit Experience" : "Add Experience"}
          onClose={() => setModal(null)}
          onSave={saveExp}
        >
          {[["Job Title","title"],["Company","company"],["Location","location"]].map(([label, k]) => (
            <div className="f-group" key={k}>
              <label className="f-label">{label}</label>
              <input className="f-input" {...field(k)} />
            </div>
          ))}
          <div className="f-row">
            <div className="f-group"><label className="f-label">From</label><input className="f-input" {...field("from")} /></div>
            <div className="f-group"><label className="f-label">To</label><input className="f-input" value={form.to || "Present"} onChange={e => setForm(p => ({ ...p, to: e.target.value }))} /></div>
          </div>
          <div className="f-group">
            <label className="f-label">Description</label>
            <textarea className="f-input" rows={4} {...field("desc")} />
          </div>
        </Modal>
      )}
    </div>
  );
}
