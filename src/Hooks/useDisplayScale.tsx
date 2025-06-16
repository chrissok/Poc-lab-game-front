import { useState, useEffect } from "react";

const useDisplayScale = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      // Always use scale of 1
      setScale(1);
      document.documentElement.style.fontSize = "100%";
    };

    updateScale();
    window.addEventListener("resize", updateScale);

    return () => {
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  return scale;
};

export default useDisplayScale;
