import { STORAGE_KEY, DEF_EXP, DEF_CERT, DEF_SKILLS, DEF_TOOLS, DEF_SOFT } from "./data.js";

export function loadData() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    const D = s ? JSON.parse(s) : {};
    if (!D.experience)  D.experience  = JSON.parse(JSON.stringify(DEF_EXP));
    if (!D.certificates)D.certificates= JSON.parse(JSON.stringify(DEF_CERT));
    if (!D.skills)      D.skills      = [...DEF_SKILLS];
    if (!D.tools)       D.tools       = JSON.parse(JSON.stringify(DEF_TOOLS));
    if (!D.softSkills)  D.softSkills  = JSON.parse(JSON.stringify(DEF_SOFT));
    if (!D.projects)    D.projects    = [];
    return D;
  } catch {
    return {
      experience:   JSON.parse(JSON.stringify(DEF_EXP)),
      certificates: JSON.parse(JSON.stringify(DEF_CERT)),
      skills:       [...DEF_SKILLS],
      tools:        JSON.parse(JSON.stringify(DEF_TOOLS)),
      softSkills:   JSON.parse(JSON.stringify(DEF_SOFT)),
      projects:     [],
    };
  }
}

export function saveData(D) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(D)); } catch {}
}
