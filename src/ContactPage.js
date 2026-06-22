import { useState } from "react";

const CONTACTS = [
  { icon: "✉", label: "Email",    val: "ahmed.samir3991@gmail.com",   href: "mailto:ahmed.samir3991@gmail.com" },
  { icon: "📞", label: "Mobile",  val: "+20 115 813 7368",             href: "tel:+201158137368" },
  { icon: "💼", label: "LinkedIn",val: "linkedin.com/in/a-samir96",    href: "https://linkedin.com/in/a-samir96" },
  { icon: "📍", label: "Location",val: "Giza, Cairo, Egypt",           href: null },
];

export function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const field = k => ({
    value: form[k],
    onChange: e => setForm(p => ({ ...p, [k]: e.target.value })),
  });

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  return (
    <div>
      <div className="page-header">
        <p className="page-eyebrow">Let's Talk</p>
        <h1 className="page-title">Get In Touch</h1>
        <div className="page-line" />
      </div>

      <div className="content">
        <div className="contact-wrap">

          {/* LEFT: info cards */}
          <div>
            <h2 className="contact-info-title">Open to new opportunities &amp; collaborations</h2>
            <p className="contact-info-sub">
              Whether you need a senior copywriter, content strategist, or technical writer —
              let's create something remarkable together.
            </p>

            {CONTACTS.map((c, i) =>
              c.href ? (
                <a
                  key={i}
                  className="contact-card"
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="cc-icon">{c.icon}</div>
                  <div>
                    <div className="cc-label">{c.label}</div>
                    <div className="cc-val">{c.val}</div>
                  </div>
                </a>
              ) : (
                <div key={i} className="contact-card" style={{ animationDelay: `${i * 80}ms` }}>
                  <div className="cc-icon">{c.icon}</div>
                  <div>
                    <div className="cc-label">{c.label}</div>
                    <div className="cc-val">{c.val}</div>
                  </div>
                </div>
              )
            )}
          </div>

          {/* RIGHT: form */}
          <div className="contact-form-card">
            {sent ? (
              <div className="sent-msg">
                <div className="sent-icon">🎉</div>
                <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 24, marginBottom: 8 }}>
                  Message Sent!
                </h3>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>
                  Thanks for reaching out. Ahmed will get back to you soon.
                </p>
                <button
                  className="btn-ghost"
                  style={{ marginTop: 20 }}
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <>
                <h3 className="form-title">Send a Message</h3>
                <div className="f-row">
                  <div className="f-group">
                    <label className="f-label">Your Name</label>
                    <input className="f-input" placeholder="Your Name" {...field("name")} />
                  </div>
                  <div className="f-group">
                    <label className="f-label">Email</label>
                    <input className="f-input" type="email" placeholder="Email@company.com" {...field("email")} />
                  </div>
                </div>
                <div className="f-group">
                  <label className="f-label">Subject</label>
                  <input className="f-input" placeholder="Project Inquiry" {...field("subject")} />
                </div>
                <div className="f-group">
                  <label className="f-label">Message</label>
                  <textarea className="f-input" rows={5} placeholder="Tell me about your project..." {...field("message")} />
                </div>
                <button className="btn-primary btn-full" onClick={handleSend}>
                  Send Message →
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
