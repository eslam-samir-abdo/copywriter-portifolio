import { useState } from "react";
import { Modal } from "./components.js";

export function SkillsPage({ data, update, isAdmin, toast }) {
  const [modal, setModal] = useState(null); // "skill" | "tool" | "soft"
  const [form, setForm]   = useState({});

  const field = k => ({
    value: form[k] ?? "",
    onChange: e => setForm(p => ({ ...p, [k]: e.target.value })),
  });

  /* SKILL */
  const delSkill = i => { update(D => { D.skills.splice(i, 1); return D; }); toast("Removed"); };
  const addSkill = () => {
    if (!form.name || data.skills.includes(form.name)) return;
    update(D => { D.skills.push(form.name); return D; });
    toast("✓ Added"); setModal(null);
  };

  /* TOOL */
  const delTool = i => { update(D => { D.tools.splice(i, 1); return D; }); toast("Removed"); };
  const addTool = () => {
    if (!form.name) return;
    update(D => { D.tools.push({ name: form.name, icon: form.icon || "🔧" }); return D; });
    toast("✓ Added"); setModal(null);
  };

  /* SOFT */
  const delSoft = i => { update(D => { D.softSkills.splice(i, 1); return D; }); toast("Removed"); };
  const addSoft = () => {
    if (!form.name) return;
    update(D => { D.softSkills.push({ name: form.name, desc: form.desc || "" }); return D; });
    toast("✓ Added"); setModal(null);
  };

  return (
    <div>
      <div className="page-header">
        <p className="page-eyebrow">Capabilities</p>
        <h1 className="page-title">Skills &amp; Expertise</h1>
        <div className="page-line" />
      </div>

      <div className="content">
        {/* CORE SKILLS */}
        <div className="cat-section">
          <div className="cat-header">
            <h2 className="cat-title">Core Skills</h2>
            <span className="cat-count">{data.skills.length} skills</span>
          </div>
          <div className="skills-wrap">
            {data.skills.map((sk, i) => (
              <span className="skill-pill" key={i} style={{ animationDelay: `${i * 30}ms` }}>
                {sk}
                {isAdmin && <button className="skill-x" onClick={() => delSkill(i)}>×</button>}
              </span>
            ))}
            {isAdmin && (
              <span className="skill-pill add-pill" onClick={() => { setForm({}); setModal("skill"); }}>
                ＋ Add Skill
              </span>
            )}
          </div>
        </div>

        {/* TOOLS */}
        <div className="sec-hdr">
          <h2 className="sec-heading" style={{ marginBottom: 0 }}>Tools &amp; Technologies</h2>
          {isAdmin && (
            <button className="btn-ghost" style={{ padding: "7px 16px", fontSize: 12 }}
              onClick={() => { setForm({ icon: "🔧" }); setModal("tool"); }}>
              + Add Tool
            </button>
          )}
        </div>
        <div className="tools-grid">
          {data.tools.map((t, i) => (
            <div className="tool-card" key={i} style={{ animationDelay: `${i * 40}ms` }}>
              {isAdmin && <button className="tool-del" onClick={() => delTool(i)}>×</button>}
              <div className="tool-icon">{t.icon || "🔧"}</div>
              <div className="tool-name">{t.name}</div>
            </div>
          ))}
        </div>

        {/* SOFT SKILLS */}
        <div className="sec-hdr">
          <h2 className="sec-heading" style={{ marginBottom: 0 }}>Soft Skills</h2>
          {isAdmin && (
            <button className="btn-ghost" style={{ padding: "7px 16px", fontSize: 12 }}
              onClick={() => { setForm({}); setModal("soft"); }}>
              + Add
            </button>
          )}
        </div>
        <div className="soft-grid">
          {data.softSkills.map((s, i) => (
            <div className="soft-card" key={i} style={{ animationDelay: `${i * 40}ms` }}>
              <div className="soft-title">{s.name}</div>
              <div className="soft-desc">{s.desc}</div>
              {isAdmin && <button className="btn-del" style={{ marginTop: 8 }} onClick={() => delSoft(i)}>Remove</button>}
            </div>
          ))}
        </div>
      </div>

      {modal === "skill" && (
        <Modal title="Add Skill" onClose={() => setModal(null)} onSave={addSkill}>
          <div className="f-group">
            <label className="f-label">Skill Name</label>
            <input className="f-input" placeholder="e.g. Email Copywriting" autoFocus {...field("name")} />
          </div>
        </Modal>
      )}

      {modal === "tool" && (
        <Modal title="Add Tool" onClose={() => setModal(null)} onSave={addTool}>
          <div className="f-group"><label className="f-label">Tool Name</label><input className="f-input" placeholder="e.g. Notion" autoFocus {...field("name")} /></div>
          <div className="f-group"><label className="f-label">Emoji Icon</label><input className="f-input" style={{ fontSize: 22 }} {...field("icon")} /></div>
        </Modal>
      )}

      {modal === "soft" && (
        <Modal title="Add Soft Skill" onClose={() => setModal(null)} onSave={addSoft}>
          <div className="f-group"><label className="f-label">Skill Name</label><input className="f-input" placeholder="e.g. Empathy" autoFocus {...field("name")} /></div>
          <div className="f-group"><label className="f-label">Description</label><input className="f-input" placeholder="Brief one-liner" {...field("desc")} /></div>
        </Modal>
      )}
    </div>
  );
}
