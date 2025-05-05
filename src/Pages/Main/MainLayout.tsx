import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { routes } from "@/Constants/NavBar";
import NavBar from "./NavBar";
import useFetchPlayer from "@/Hooks/useFetchPlayer";
import { PlayerProvider } from "@/Contexts/PlayerContext";
import RegisterPlayer from "../Home/Register";

const MainLayout: React.FC = () => {
  const { player } = useFetchPlayer();
  return (
    <div className="flex flex-col">
      <div className="flex-grow rounded-lg mt-6 w-max-[1980px]">
        {player && (
          <PlayerProvider>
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
        )}
        {!player && <RegisterPlayer />}
      </div>
    </div>
  );
};

export default MainLayout;
