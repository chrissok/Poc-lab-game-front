import { useState, useEffect } from "react";

const useDisplayScale = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      // Get the device pixel ratio
      const dpr = window.devicePixelRatio || 1;

      // Get the screen resolution
      const screenWidth = window.screen.width;
      const screenHeight = window.screen.height;

      // Calculate a scale factor based on resolution and DPR
      let newScale = 1;

      // Adjust scale for high resolution displays
      if (screenWidth >= 3840 || screenHeight >= 2160) {
        // 4K
        newScale = Math.max(1, dpr / 2);
      } else if (screenWidth >= 2560 || screenHeight >= 1440) {
        // 2K/QHD
        newScale = Math.max(1, dpr / 1.5);
      }

      setScale(newScale);

      // Apply the scale to the root element
      document.documentElement.style.fontSize = `${100 * newScale}%`;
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
