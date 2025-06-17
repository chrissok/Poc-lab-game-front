import React from "react";
import { useCurrentAccount } from "@mysten/dapp-kit";
import MainLayout from "./Pages/Main/MainLayout";
import Login from "./Pages/Login";
import useWindowWidth from "./Hooks/useWindowWidth";
import MainLayoutMobile from "./Pages/Main/MainLayoutMobile";
import useDisplayScale from "./Hooks/useDisplayScale";
import { useAssetPreloader } from "./Utils/preloader";
import onboardingImg1 from "./Pages/onboarding-1.png";
import onboardingImg2 from "./Pages/onboarding-2.png";
import onboardingImg3 from "./Pages/onboarding-3.png";
import onboardingImg4 from "./Pages/onboarding-4.png";
import onboardingBg from "./Pages/onboarding-bg-hd.png";

const App: React.FC = () => {
  const account = useCurrentAccount();
  const isMobile = useWindowWidth();
  useDisplayScale(); // Initialize display scaling

  // Create array of all assets to preload
  const assetsToPreload = [
    { url: onboardingImg1, type: "image" as const },
    { url: onboardingImg2, type: "image" as const },
    { url: onboardingImg3, type: "image" as const },
    { url: onboardingImg4, type: "image" as const },
    { url: onboardingBg, type: "image" as const },
  ];

  useAssetPreloader(assetsToPreload);

  if (!account) {
    return <Login />;
  }

  return (
    <div className="">
      {isMobile ? (
        <div className="flex-grow">
          <MainLayoutMobile />
        </div>
      ) : (
        <div className="flex-grow">
          <MainLayout />
        </div>
      )}
    </div>
  );
};

export default App;
