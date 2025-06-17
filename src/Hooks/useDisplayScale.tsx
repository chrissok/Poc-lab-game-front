import { useState, useEffect } from "react";

const useDisplayScale = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const dpr = window.devicePixelRatio || 1;

      console.log("DPR:", dpr);

      // Simple DPR adjustment
      if (dpr > 1) {
        // Reduce the impact of high DPR by 50%
        const zoomLevel = 1 / (1 + (dpr - 1) * 0.5);
        document.documentElement.style.zoom = `${zoomLevel}`;
      } else {
        document.documentElement.style.zoom = "1";
      }

      setScale(1);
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
