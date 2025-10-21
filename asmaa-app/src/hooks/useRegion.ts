import { useState, useEffect } from "react";

export const useRegion = () => {
  const [region, setRegion] = useState(localStorage.getItem("region") || "");

  useEffect(() => {
    localStorage.setItem("region", region);
  }, [region]);

  return { region, setRegion };
};
