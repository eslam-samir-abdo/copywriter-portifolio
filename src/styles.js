const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
:root{
  --ink:#1a1a1a;--cream:#faf8f3;--gold:#c9a84c;--gold-light:#f0e6c8;
  --muted:#6b6860;--border:#e8e3d8;--card:#fff;--accent:#2d4a3e;--accent-light:#e8f0ec;
  --sidebar:72px;--mob-nav:64px;
}
html,body,#root{height:100%;font-family:'DM Sans',sans-serif;background:var(--cream);color:var(--ink)}
body{overflow-x:hidden}

/* SIDEBAR */
.sidebar{position:fixed;left:0;top:0;bottom:0;width:var(--sidebar);background:var(--ink);display:flex;flex-direction:column;align-items:center;padding:24px 0;z-index:200;gap:6px}
.sidebar-logo{font-family:'Playfair Display',serif;color:var(--gold);font-size:18px;font-weight:700;margin-bottom:20px;letter-spacing:1px;cursor:default;user-select:none}
.nav-link{display:flex;flex-direction:column;align-items:center;gap:5px;padding:12px 8px;color:#666;text-decoration:none;border-radius:10px;width:58px;transition:.2s;position:relative;cursor:pointer;background:none;border:none;font-family:'DM Sans',sans-serif}
.nav-link:hover{background:rgba(255,255,255,.08);color:#fff}
.nav-link.active{color:var(--gold)}
.nav-link.active::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:3px;height:32px;background:var(--gold);border-radius:0 3px 3px 0}
.nav-icon{font-size:20px;line-height:1}
.nav-label{font-size:9px;letter-spacing:.5px;text-transform:uppercase}

/* MOBILE NAV */
.mob-nav{display:none;position:fixed;bottom:0;left:0;right:0;height:var(--mob-nav);background:var(--ink);z-index:200;justify-content:space-around;align-items:center;border-top:1px solid rgba(255,255,255,.08)}
.mob-link{display:flex;flex-direction:column;align-items:center;gap:3px;color:#666;cursor:pointer;background:none;border:none;font-family:'DM Sans',sans-serif;padding:8px 12px;border-radius:10px;transition:.2s;flex:1}
.mob-link:hover,.mob-link.active{color:var(--gold)}
.mob-icon{font-size:20px;line-height:1}
.mob-label{font-size:8px;letter-spacing:.5px;text-transform:uppercase}

/* LAYOUT */
.app{display:flex;min-height:100vh}
.main{margin-left:var(--sidebar);flex:1;min-height:100vh}

/* HOME */
.home-bg{background:var(--ink);color:#fff;min-height:100vh;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden}
.orb{position:absolute;border-radius:50%;filter:blur(80px);opacity:.18;pointer-events:none}
.orb1{width:600px;height:600px;background:#2d4a3e;top:-100px;right:-100px;animation:orbFloat 8s ease-in-out infinite}
.orb2{width:400px;height:400px;background:var(--gold);bottom:-150px;left:10%;animation:orbFloat 6s ease-in-out 2s infinite reverse}
.orb3{width:250px;height:250px;background:#1a3a4a;top:30%;left:20%;animation:orbFloat 10s ease-in-out 1s infinite}
@keyframes orbFloat{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(20px,-30px) scale(1.05)}}

.hero-inner{position:relative;z-index:1;text-align:center;padding:48px 32px}
.eyebrow{font-size:11px;letter-spacing:5px;text-transform:uppercase;color:var(--gold);margin-bottom:28px}
.hero-name{font-family:'Playfair Display',serif;font-size:clamp(56px,9vw,100px);line-height:1;margin-bottom:24px}
.hero-name em{color:var(--gold);font-style:italic}
.tagline{font-size:18px;color:rgba(255,255,255,.55);max-width:520px;margin:0 auto 12px;font-weight:300;line-height:1.6}
.sub{font-size:13px;color:rgba(255,255,255,.3);margin-bottom:48px;letter-spacing:1px}
.badges{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:56px}
.badge{padding:8px 20px;border:1px solid rgba(201,168,76,.3);color:var(--gold);border-radius:100px;font-size:12px;letter-spacing:1.5px}
.cta-row{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.cta-btn{padding:14px 32px;border-radius:10px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;text-decoration:none;transition:.25s;cursor:pointer;border:none;display:inline-block}
.cta-primary{background:var(--gold);color:var(--ink)}
.cta-primary:hover{background:#e0bb5e;transform:translateY(-2px)}
.cta-ghost{background:transparent;color:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.2)}
.cta-ghost:hover{border-color:var(--gold);color:var(--gold)}

/* HERO ANIMATIONS - first visit only */
.hero-anim .eyebrow{animation:heroUp .7s ease .2s both}
.hero-anim .hero-name{animation:heroUp .7s ease .4s both}
.hero-anim .tagline{animation:heroUp .7s ease .55s both}
.hero-anim .sub{animation:heroUp .7s ease .65s both}
.hero-anim .badges{animation:heroUp .7s ease .75s both}
.hero-anim .cta-row{animation:heroUp .7s ease .9s both}
@keyframes heroUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}

.hero-static .eyebrow,
.hero-static .hero-name,
.hero-static .tagline,
.hero-static .sub,
.hero-static .badges,
.hero-static .cta-row{animation:none!important;opacity:1!important;transform:none!important}

/* PAGE */
.page-header{padding:56px 60px 0;animation:fadeInUp .6s ease .1s both}
.page-eyebrow{font-size:10px;letter-spacing:5px;text-transform:uppercase;color:var(--gold);margin-bottom:10px}
.page-title{font-family:'Playfair Display',serif;font-size:clamp(36px,5vw,56px);line-height:1.1}
.page-line{width:48px;height:2px;background:var(--gold);margin:16px 0 0}
.content{padding:48px 60px 80px}

@keyframes fadeInUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes scaleIn{from{transform:scale(.94);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes slideInLeft{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:none}}
@keyframes slideInRight{from{opacity:0;transform:translateX(24px)}to{opacity:1;transform:none}}
@keyframes popIn{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}

/* TABS */
.tabs{display:flex;gap:0;margin-bottom:48px;border-bottom:1px solid var(--border)}
.tab-btn{padding:14px 28px;font-size:14px;font-family:'DM Sans',sans-serif;background:none;border:none;border-bottom:2px solid transparent;margin-bottom:-1px;color:var(--muted);cursor:pointer;transition:.2s;letter-spacing:.3px}
.tab-btn:hover{color:var(--ink)}
.tab-btn.active{color:var(--accent);border-bottom-color:var(--gold);font-weight:500}

/* TIMELINE */
.timeline{position:relative;padding-left:28px}
.timeline::before{content:'';position:absolute;left:0;top:8px;bottom:8px;width:1px;background:var(--border)}
.exp-item{position:relative;margin-bottom:48px;animation:slideInLeft .5s ease both}
.exp-dot{position:absolute;left:-33px;top:6px;width:11px;height:11px;border-radius:50%;background:var(--cream);border:2px solid var(--border);transition:.3s}
.exp-item:hover .exp-dot{background:var(--gold);border-color:var(--gold);transform:scale(1.3)}
.exp-meta{display:flex;align-items:baseline;gap:12px;margin-bottom:6px;flex-wrap:wrap}
.exp-date{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--gold);font-weight:500}
.exp-loc{font-size:11px;color:var(--muted)}
.exp-title{font-family:'Playfair Display',serif;font-size:22px;margin-bottom:4px}
.exp-company{font-size:13px;color:var(--gold);font-weight:500;letter-spacing:.5px;margin-bottom:12px}
.exp-desc{font-size:14px;color:var(--muted);line-height:1.78;max-width:680px}
.exp-actions{display:flex;gap:12px;margin-top:14px}

/* CERT */
.cert-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px}
.cert-card{display:flex;align-items:flex-start;gap:14px;padding:18px 20px;border:1px solid var(--border);border-radius:12px;background:var(--card);transition:.25s;animation:popIn .4s ease both}
.cert-card:hover{border-color:var(--gold);background:var(--gold-light);transform:translateY(-2px)}
.cert-icon{width:40px;height:40px;background:var(--gold-light);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.cert-body{flex:1}
.cert-name{font-weight:500;font-size:14px;margin-bottom:4px;line-height:1.4}
.cert-issuer{font-size:12px;color:var(--muted);margin-bottom:6px}
.cert-date{font-size:11px;letter-spacing:1px;text-transform:uppercase;color:var(--gold)}
.cert-del{background:none;border:none;cursor:pointer;color:#ddd;font-size:18px;transition:.2s;padding:0;flex-shrink:0}
.cert-del:hover{color:#e24b4a}

/* SKILLS */
.cat-section{margin-bottom:52px;animation:fadeInUp .6s ease both}
.cat-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}
.cat-title{font-family:'Playfair Display',serif;font-size:22px}
.cat-count{font-size:12px;color:var(--muted);background:var(--gold-light);padding:4px 12px;border-radius:100px}
.skills-wrap{display:flex;flex-wrap:wrap;gap:10px}
.skill-pill{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border:1px solid var(--border);border-radius:100px;background:var(--card);font-size:13px;transition:.25s;cursor:default;animation:popIn .35s ease both}
.skill-pill:hover{border-color:var(--gold);background:var(--gold-light);transform:translateY(-2px)}
.skill-x{background:none;border:none;cursor:pointer;color:#ccc;font-size:14px;line-height:1;opacity:0;transition:.2s;padding:0;margin-left:2px}
.skill-pill:hover .skill-x{opacity:1;color:#e24b4a}
.add-pill{border-style:dashed;color:var(--muted);cursor:pointer}
.add-pill:hover{border-color:var(--gold);color:var(--gold);background:var(--gold-light)}
.tools-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px;margin-bottom:52px}
.tool-card{padding:16px;border:1px solid var(--border);border-radius:12px;background:var(--card);text-align:center;transition:.25s;position:relative;animation:popIn .4s ease both}
.tool-card:hover{border-color:var(--gold);background:var(--gold-light);transform:translateY(-3px)}
.tool-icon{font-size:24px;margin-bottom:8px}
.tool-name{font-size:12px;font-weight:500}
.tool-del{position:absolute;top:6px;right:8px;background:none;border:none;cursor:pointer;font-size:12px;color:transparent;transition:.2s}
.tool-card:hover .tool-del{color:#e24b4a}
.soft-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}
.soft-card{padding:16px 20px;border:1px solid var(--border);border-radius:12px;background:var(--card);transition:.25s;animation:slideInRight .5s ease both}
.soft-card:hover{border-color:var(--gold);background:var(--accent-light);transform:translateY(-2px)}
.soft-title{font-weight:500;font-size:14px;margin-bottom:4px}
.soft-desc{font-size:12px;color:var(--muted)}
.sec-heading{font-family:'Playfair Display',serif;font-size:22px;margin-bottom:20px}
.sec-hdr{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px}

/* PROJECTS */
.filter-bar{display:flex;gap:8px;margin-bottom:36px;flex-wrap:wrap}
.filter-btn{padding:8px 18px;border:1px solid var(--border);border-radius:100px;background:none;font-size:12px;letter-spacing:.5px;cursor:pointer;font-family:'DM Sans',sans-serif;color:var(--muted);transition:.2s}
.filter-btn:hover{border-color:var(--gold);color:var(--ink)}
.filter-btn.active{background:var(--ink);color:#fff;border-color:var(--ink)}
.proj-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:22px}
.proj-card{border:1px solid var(--border);border-radius:14px;overflow:hidden;background:var(--card);transition:.3s;animation:fadeInUp .5s ease both}
.proj-card:hover{transform:translateY(-5px);border-color:var(--gold);box-shadow:0 10px 36px rgba(201,168,76,.12)}
.proj-thumb{height:160px;display:flex;align-items:center;justify-content:center;font-size:40px;position:relative;overflow:hidden}
.proj-thumb::after{content:'';position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,rgba(0,0,0,.35))}
.proj-body{padding:20px}
.proj-type{font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:var(--gold);margin-bottom:6px}
.proj-title{font-family:'Playfair Display',serif;font-size:18px;margin-bottom:8px}
.proj-desc{font-size:13px;color:var(--muted);line-height:1.65}
.proj-btns{display:flex;gap:10px;margin-top:14px}
.add-card{border:1px dashed var(--border);border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:var(--muted);background:transparent;cursor:pointer;min-height:240px;font-size:14px;font-family:'DM Sans',sans-serif;transition:.25s;width:100%}
.add-card:hover{border-color:var(--gold);color:var(--gold);background:var(--gold-light)}
.add-icon{font-size:32px;opacity:.4}
.empty-state{grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--muted)}

/* CONTACT */
.contact-wrap{display:grid;grid-template-columns:1fr 1.2fr;gap:48px;align-items:start;animation:fadeInUp .6s ease .1s both}
.contact-info-title{font-family:'Playfair Display',serif;font-size:32px;margin-bottom:12px;line-height:1.2}
.contact-info-sub{color:var(--muted);font-size:14px;line-height:1.7;margin-bottom:36px;max-width:360px}
.contact-card{display:flex;align-items:center;gap:16px;padding:16px 20px;border:1px solid var(--border);border-radius:12px;background:var(--card);margin-bottom:12px;transition:.25s;animation:slideInLeft .5s ease both;text-decoration:none;color:inherit}
.contact-card:hover{border-color:var(--gold);background:var(--gold-light);transform:translateX(4px)}
.cc-icon{width:40px;height:40px;background:var(--gold-light);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;transition:.25s}
.contact-card:hover .cc-icon{background:var(--gold);color:#fff}
.cc-label{font-size:11px;color:var(--muted);text-transform:uppercase;letter-spacing:1px}
.cc-val{font-size:14px;font-weight:500}
.contact-form-card{background:var(--card);border:1px solid var(--border);border-radius:18px;padding:32px;animation:slideInRight .5s ease .2s both}
.form-title{font-family:'Playfair Display',serif;font-size:22px;margin-bottom:24px}
.sent-msg{text-align:center;padding:32px}
.sent-icon{font-size:48px;margin-bottom:12px}

/* FORM */
.f-group{margin-bottom:18px}
.f-label{display:block;font-size:11px;letter-spacing:.8px;text-transform:uppercase;color:var(--muted);margin-bottom:7px}
.f-input{width:100%;padding:11px 14px;border:1px solid var(--border);border-radius:9px;font-family:'DM Sans',sans-serif;font-size:14px;background:var(--cream);outline:none;transition:.2s;color:var(--ink);resize:none}
.f-input:focus{border-color:var(--gold);background:#fff;box-shadow:0 0 0 3px rgba(201,168,76,.1)}
.f-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
select.f-input{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%236b6860' d='M6 8L1 3h10z'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center}

/* BUTTONS */
.btn-primary{padding:11px 26px;background:var(--ink);color:#fff;border:none;border-radius:9px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;transition:.2s}
.btn-primary:hover{background:var(--accent);transform:translateY(-1px)}
.btn-ghost{padding:11px 20px;background:none;color:var(--muted);border:1px solid var(--border);border-radius:9px;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:14px;transition:.2s}
.btn-ghost:hover{color:var(--ink);border-color:var(--ink)}
.btn-sm{padding:6px 14px !important;font-size:12px !important}
.btn-del{background:none;border:none;cursor:pointer;color:#e24b4a;font-size:12px;font-family:'DM Sans',sans-serif;padding:4px 0}
.btn-del:hover{text-decoration:underline}
.btn-full{width:100%;padding:14px;font-size:15px;border-radius:10px}

/* MODAL */
.backdrop{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:300;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeModal .2s ease}
@keyframes fadeModal{from{opacity:0}to{opacity:1}}
.modal{background:#fff;border-radius:18px;width:100%;max-width:600px;max-height:88vh;overflow:hidden;display:flex;flex-direction:column;animation:scaleIn .22s ease}
.modal-head{padding:22px 26px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;flex-shrink:0}
.modal-head h3{font-family:'Playfair Display',serif;font-size:22px}
.modal-close{background:none;border:none;cursor:pointer;font-size:26px;color:var(--muted);line-height:1}
.modal-body{padding:26px;overflow-y:auto;flex:1}
.modal-foot{padding:18px 26px;border-top:1px solid var(--border);display:flex;justify-content:flex-end;gap:10px;background:#fafaf8;flex-shrink:0}

/* TOAST */
.toast{position:fixed;top:20px;left:50%;transform:translateX(-50%) translateY(-80px);background:var(--accent);color:#fff;padding:11px 24px;border-radius:100px;font-size:13px;z-index:500;transition:.35s;pointer-events:none}
.toast.show{transform:translateX(-50%) translateY(0)}

/* AUTH */
.auth-overlay{position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:400;display:flex;align-items:center;justify-content:center;padding:20px;backdrop-filter:blur(4px);animation:fadeModal .2s ease}
.auth-box{background:#fff;border-radius:18px;padding:36px;width:100%;max-width:380px;text-align:center;animation:scaleIn .25s ease}
.auth-box h3{font-family:'Playfair Display',serif;font-size:24px;margin-bottom:8px}
.auth-box p{color:var(--muted);font-size:14px;margin-bottom:24px}
.auth-err{color:#e24b4a;font-size:13px;margin-top:12px}
.lock-icon{font-size:36px;margin-bottom:16px}

/* EDIT BADGE */
.edit-mode-badge{position:fixed;top:12px;right:16px;background:var(--accent);color:#fff;padding:6px 14px;border-radius:100px;font-size:11px;z-index:100;display:flex;align-items:center;gap:8px;animation:popIn .3s ease}
.edit-mode-badge button{background:none;border:none;cursor:pointer;color:rgba(255,255,255,.7);font-size:12px;font-family:'DM Sans',sans-serif;transition:.2s}
.edit-mode-badge button:hover{color:#fff}

/* ABOUT PAGE */
.about-bio-wrap{display:flex;gap:32px;align-items:flex-start;margin-bottom:56px;animation:fadeInUp .6s ease both}
.about-avatar{width:100px;height:100px;border-radius:50%;background:var(--ink);color:var(--gold);font-family:'Playfair Display',serif;font-size:28px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;letter-spacing:1px;box-shadow:0 4px 24px rgba(0,0,0,.12)}
.about-bio-body{flex:1}
.about-bio-name{font-family:'Playfair Display',serif;font-size:28px;margin-bottom:4px}
.about-bio-name span{color:var(--gold)}
.about-bio-role{font-size:13px;color:var(--muted);letter-spacing:.5px;margin-bottom:16px}
.about-bio-text{font-size:15px;line-height:1.8;color:#444;max-width:680px}
.about-section{margin-bottom:52px}
.about-section-title{font-family:'Playfair Display',serif;font-size:22px;margin-bottom:20px;position:relative;padding-bottom:12px}
.about-section-title::after{content:'';position:absolute;bottom:0;left:0;width:36px;height:2px;background:var(--gold)}
.info-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.info-card{display:flex;align-items:center;gap:14px;padding:14px 18px;border:1px solid var(--border);border-radius:12px;background:var(--card);transition:.25s;animation:slideInLeft .5s ease both}
.info-card:hover{border-color:var(--gold);background:var(--gold-light);transform:translateX(4px)}
.info-icon{font-size:22px;flex-shrink:0;width:36px;text-align:center}
.info-label{font-size:10px;letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:3px}
.info-value{font-size:14px;font-weight:500}

/* RESPONSIVE */
@media(max-width:900px){.contact-wrap{grid-template-columns:1fr}.f-row{grid-template-columns:1fr}}
@media(max-width:700px){
  :root{--sidebar:0px}
  .sidebar{display:none}
  .mob-nav{display:flex}
  .main{margin-left:0;padding-bottom:var(--mob-nav)}
  .page-header{padding:36px 24px 0}
  .content{padding:32px 24px 60px}
  .proj-grid{grid-template-columns:1fr}
  .tools-grid{grid-template-columns:repeat(auto-fill,minmax(110px,1fr))}
  .soft-grid{grid-template-columns:1fr}
  .cert-grid{grid-template-columns:1fr}
  .about-bio-wrap{flex-direction:column;gap:20px}
  .info-grid{grid-template-columns:1fr}
}
`;

export default css;
