import { useState, useEffect } from "react";

const useDisplayScale = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      // Get device pixel ratio and viewport width
      const dpr = window.devicePixelRatio || 1;
      const viewportWidth = window.innerWidth;

      console.log("Viewport width:", viewportWidth);
      console.log("DPR:", dpr);

      // Calculate base scale based on viewport width
      let baseScale = 1;
      if (viewportWidth >= 2560) {
        // For high-res displays like 2560x1600
        baseScale = 0.6;
        // Only apply DPR adjustment for high-res displays
        baseScale = baseScale / Math.max(1, dpr);
        // Only update font size for high-res displays
        const fontSizePercentage = Math.round(0.8 * 100);
        document.documentElement.style.fontSize = `${fontSizePercentage}%`;
      } else {
        // Reset font size to default for 1080p and lower resolutions
        document.documentElement.style.fontSize = "100%";
      }

      setScale(baseScale);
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
