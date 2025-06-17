import { useState, useEffect } from "react";

const useDisplayScale = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      // Get the actual window size the user sees
      const windowWidth = window.outerWidth;
      const dpr = window.devicePixelRatio || 1;

      console.log("Window width:", windowWidth);
      console.log("DPR:", dpr);
      console.log("Screen width:", window.screen.width);
      console.log("Inner width:", window.innerWidth);

      // Calculate base scale based on window width
      let baseScale = 1;
      if (windowWidth >= 1920) {
        // For high-res displays
        baseScale = 0.6;
        // Only apply DPR adjustment for high-res displays
        baseScale = baseScale / Math.max(1, dpr);
        // Only update font size for high-res displays
        const fontSizePercentage = Math.round(0.8 * 100);
        document.documentElement.style.fontSize = `${fontSizePercentage}%`;
      } else {
        // Reset font size to default for lower resolutions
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
