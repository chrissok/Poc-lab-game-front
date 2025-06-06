import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { routes } from "@/Constants/NavBar";
import NavBar from "./NavBar";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { PlayerProvider } from "@/Contexts/PlayerContext";
import Onboarding from "../Onboarding";
import { useState } from "react";
import { Toaster } from "react-hot-toast";

const MainLayout: React.FC = () => {
  const { player } = useFetchPlayer();
  const [closeOnboarding, setCloseOnboarding] = useState(false);
  return (
    <>
      {player && closeOnboarding && (
        <div className="flex-grow rounded-lg mt-6 w-max-[1980px]">
          <PlayerProvider>
            <Toaster />
            <Router>
              <div className="h-[80px]">
                <NavBar routes={routes} />
              </div>
              <Routes>
                {routes.map(({ route, element }) => (
                  <Route key={route} path={route} element={element} />
                ))}
              </Routes>
              {/* Bottom Navbar */}
            </Router>
          </PlayerProvider>
        </div>
      )}
      {!closeOnboarding && (
        <Onboarding setCloseOnboarding={setCloseOnboarding} />
      )}
    </>
  );
};

export default MainLayout;
