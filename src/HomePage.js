export function HomePage({ navigate, hasSeenHome }) {
  const cls = hasSeenHome ? "hero-static" : "hero-anim";

  return (
    <div className="home-bg">
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />
      <div className={`hero-inner ${cls}`}>
        <p className="eyebrow">Creative Content &amp; Copywriting</p>
        <h1 className="hero-name">
          <em>Ahmed</em>
          <br />
          Samir
        </h1>
        <p className="tagline">Senior Copywriter · Content Manager · Technical Writer</p>
        <p className="sub">Cairo, Egypt &nbsp;·&nbsp; +6 Years Experience &nbsp;·&nbsp; Bilingual AR / EN</p>
        <div className="badges">
          <span className="badge">Brand Storytelling</span>
          <span className="badge">Technical Writing</span>
          <span className="badge">Content Strategy</span>
          <span className="badge">SEO</span>
        </div>
        <div className="cta-row">
          <button className="cta-btn cta-primary" onClick={() => navigate("projects", "exp")}>
            View Experience
          </button>
          <button className="cta-btn cta-ghost" onClick={() => navigate("contact")}>
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  );
}
