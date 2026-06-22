import { useState, useRef } from "react";

import css                    from "./styles.js";
import { useData }            from "./useData.js";
import { Toast, AuthGate }    from "./components.js";
import { Sidebar, MobNav }    from "./Nav.js";
import { HomePage }           from "./HomePage.js";
import { AboutPage }          from "./AboutPage.js";
import { ProjectsPage }       from "./ProjectsPage.js";
import { SkillsPage }         from "./SkillsPage.js";
import { ContactPage }        from "./ContactPage.js";

export default function App() {
  const [page, setPage]         = useState("home");
  const [activeTab, setActiveTab] = useState(null);
  const [data, update]          = useData();
  const [toastMsg, setToastMsg] = useState("");
  const [isAdmin, setIsAdmin]   = useState(false);
  const [showAuth, setShowAuth] = useState(false);

  const hasSeenHomeRef = useRef(false);
  const [hasSeenHome, setHasSeenHome] = useState(false);

  const toast = (m) => {
    setToastMsg(m);
    setTimeout(() => setToastMsg(""), 2200);
  };

  /* navigate(page, tab?) */
  const navigate = (p, tab = null) => {
    if (page === "home" && !hasSeenHomeRef.current) {
      hasSeenHomeRef.current = true;
      setHasSeenHome(true);
    }
    setActiveTab(tab);
    setPage(p);
  };

  /* desktop: triple-click on logo */
  const logoClickCount = useRef(0);
  const logoTimer      = useRef(null);
  const handleLogoClick = () => {
    logoClickCount.current += 1;
    clearTimeout(logoTimer.current);
    logoTimer.current = setTimeout(() => { logoClickCount.current = 0; }, 800);
    if (logoClickCount.current >= 3) {
      logoClickCount.current = 0;
      if (!isAdmin) setShowAuth(true);
    }
  };

  /* mobile: admin button */
  const handleMobAdmin = () => {
    if (isAdmin) logout();
    else setShowAuth(true);
  };

  const onAuth  = () => { setIsAdmin(true);  setShowAuth(false); toast("✓ Admin mode enabled"); };
  const onClose = () => setShowAuth(false);
  const logout  = () => { setIsAdmin(false); toast("Logged out"); };

  const pageProps = { data, update, isAdmin, toast };

  return (
    <>
      <style>{css}</style>

      <div className="app">
        <Sidebar page={page} navigate={navigate} />

        <div
          style={{ position: "fixed", left: 0, top: 0, width: 72, height: 60, zIndex: 201, cursor: "default" }}
          onClick={handleLogoClick}
        />

        <main
          className="main"
          style={page === "home" ? {} : { background: "var(--cream)", color: "var(--ink)" }}
        >
          {page === "home"     && <HomePage     navigate={navigate} hasSeenHome={hasSeenHome} />}
          {page === "about"    && <AboutPage    {...pageProps} />}
          {page === "projects" && <ProjectsPage {...pageProps} initialTab={activeTab} />}
          {page === "skills"   && <SkillsPage   {...pageProps} />}
          {page === "contact"  && <ContactPage />}
        </main>

        <MobNav
          page={page}
          navigate={navigate}
          onAdminClick={handleMobAdmin}
          isAdmin={isAdmin}
        />
      </div>

      {isAdmin && (
        <div className="edit-mode-badge">
          ✏️ Edit Mode
          <button onClick={logout}>Exit</button>
        </div>
      )}

      {showAuth && <AuthGate onAuth={onAuth} onClose={onClose} />}
      <Toast msg={toastMsg} />
    </>
  );
}
