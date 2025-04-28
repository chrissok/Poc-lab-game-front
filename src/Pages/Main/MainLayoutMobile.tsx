import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { routes } from "@/Constants/NavBar";
import NavBarMobile from "./NavBarMobile";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { PlayerProvider } from "@/Contexts/PlayerContext";
import RegisterPlayer from "../Home/RegisterDeprecated";
import TopNavBarMobile from "./TopNavBarMobile";

const MainLayoutMobile: React.FC = () => {
  const { player } = useFetchPlayer();
  return (
    <>
      {player && (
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
          {!player && <RegisterPlayer />}
        </PlayerProvider>
      )}
    </>
  );
};

export default MainLayoutMobile;
