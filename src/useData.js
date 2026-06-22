import { useState, useCallback } from "react";
import { loadData, saveData } from "./storage.js";

export function useData() {
  const [data, setData] = useState(loadData);

  const update = useCallback((fn) => {
    setData(prev => {
      const next = fn({ ...prev });
      saveData(next);
      return next;
    });
  }, []);

  return [data, update];
}
