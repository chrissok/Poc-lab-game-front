import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { routes } from "@/Constants/NavBar";
import NavBarMobile from "./NavBarMobile";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { PlayerProvider } from "@/Contexts/PlayerContext";
import TopNavBarMobile from "./TopNavBarMobile";
import OnboardingMobile from "../OnboardingMobile";
import { useState } from "react";
import LoadingScreen from "@/Components/LoadingScreen";

const MainLayoutMobile: React.FC = () => {
  const { isLoading } = useFetchPlayer();
  const [closeOnboarding, setCloseOnboarding] = useState(false);

  // Show loading screen while fetching player data after onboarding
  if (closeOnboarding && isLoading) {
    return <LoadingScreen progress={50} />;
  }

  return (
    <>
      {closeOnboarding ? (
        <PlayerProvider>
          <Router>
            <TopNavBarMobile />
            <div className="relative overflow-hidden">
              <div className="flex flex-col">
                <div className="flex-grow rounded-lg">
                  <Routes>
                    {routes.map(({ route, element }) => (
                      <Route key={route} path={route} element={element} />
                    ))}
                  </Routes>
                  {/* Bottom Navbar */}
                  <div className="h-24 w-full"></div>
                </div>
              </div>
              <NavBarMobile routes={routes} />
            </div>
          </Router>
        </PlayerProvider>
      ) : (
        <OnboardingMobile setCloseOnboarding={setCloseOnboarding} />
      )}
    </>
  );
};

export default MainLayoutMobile;
