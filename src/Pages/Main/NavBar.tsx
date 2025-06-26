import { Route } from "@/Constants/NavBar";
import { Fonts } from "@/TwClassnames/Fonts";
import { Link, useLocation } from "react-router-dom";
import logo from "./pip-logo.png";
import settings from "./settings.svg";
import ProfileWidget from "./ProfileWidget";
import { useState } from "react";
import Modal from "@/Components/Modal";
import Settings from "./Settings";
import Rules from "./Rules";
import MaterialsCard from "@/Pages/Home/MaterialsCard";

function NavBar({ routes }: { routes: Route[] }) {
  const [openProfile, setOpenProfile] = useState(false);
  const [openRules, setOpenRules] = useState(false);
  const location = useLocation();

  return (
    <>
      <div className="fixed top-0 left-0 bg-white w-full h-[80px] flex items-center px-4 justify-between z-[1000]">
        {/* Left: Logo and profile */}
        <div className="flex gap-2 sm:gap-4 lg:gap-6 items-center w-fit min-w-0 flex-shrink-0">
          <div className="mb-[-40px]">
            <img
              src={logo}
              width={80}
              height={80}
              className="object-scale-down w-[60px] h-[65px] sm:w-[80px] sm:h-[85px] lg:w-[94px] lg:h-[101px] min-w-0"
            />
          </div>
          <div className="hidden sm:block">
            <ProfileWidget />
          </div>
        </div>

        {/* Center: Routes nav - absolutely centered */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex justify-center px-2 sm:px-5 gap-2 sm:gap-4 lg:gap-8">
          {routes.map((route, index) => {
            const isActive = location.pathname === route.route;
            return (
              <Link to={route.route} className="text-center" key={index}>
                {route.label === "Tower Challenge" ? (
                  <WeeklyChallengeButton
                    isActive={location.pathname === "/tower"}
                  />
                ) : (
                  <div className="flex flex-col items-center group">
                    <div
                      className={`flex items-center justify-center gap-1 font-super-comic text-sm sm:text-lg xl:text-xl 
                      } ${
                        isActive
                          ? "text-blue-600"
                          : "group-hover:text-blue-600 group"
                      }`}
                    >
                      <div className={`whitespace-nowrap mt-1 sm:mt-2 xl:mt-3`}>
                        {route.label}
                      </div>
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </div>

        {/* Right: Materials, How to play, and Settings */}
        <div className="flex justify-end items-center gap-1 sm:gap-2 lg:gap-4 min-w-0 flex-shrink-0">
          <div className="hidden lg:block">
            <MaterialsCard />
          </div>
          <div
            className="text-white font-super-comic hover:bg-blue-500 text-xs sm:text-sm xl:text-xl p-1 sm:p-2 xl:p-3 rounded-lg  
						border-2 border-slate-700  bg-pip-blue-base
						cursor-pointer hover:scale-[1.03] transition-all duration-300 ease-in-out text-nowrap"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#000",
            }}
            onClick={() => setOpenRules(true)}
          >
            <span className="hidden sm:inline">How to play</span>
            <span className="sm:hidden">Rules</span>
          </div>
          <img
            src={settings}
            className="hover:cursor-pointer w-6 h-6 sm:w-8 sm:h-8 lg:w-auto lg:h-auto"
            onClick={() => setOpenProfile(true)}
          />
        </div>
      </div>

      <Modal
        isOpen={openProfile}
        closeModal={() => setOpenProfile(false)}
        wrapperStyle="w-[90vw] max-w-[480px] h-[600px] bg-white rounded-xl"
      >
        <Settings />
      </Modal>
      <Modal
        isOpen={openRules}
        closeModal={() => setOpenRules(false)}
        wrapperStyle="w-[90vw] max-w-[480px] h-[626px] bg-white rounded-xl"
      >
        <Rules />
      </Modal>
    </>
  );
}
export default NavBar;

function WeeklyChallengeButton({ isActive }: { isActive: boolean }) {
  return (
    <div
      className={`p-1 sm:p-2 lg:p-3 w-[180px] sm:w-[220px] lg:w-[290px] h-[36px] sm:h-[42px] lg:h-[48px] bg-pip-yellow-base hover:bg-pip-yellow-tint
		transition-all duration-300 ease-in-out
		 border-pip-yellow-dark border-[2px] rounded-xl relative overflow-hidden ${
       isActive ? "text-yellow-700" : "group-hover:text-blue-600 group"
     }`}
    >
      <div
        className={`${Fonts.pip.super_cartoon.h4} text-center text-xs sm:text-sm lg:text-base`}
      >
        <span className="hidden sm:inline">Tower Challenge</span>
        <span className="sm:hidden">Tower</span>
      </div>
      <div className="absolute top-[-1px] left-[-18%]">
        <svg
          width="106"
          height="45"
          viewBox="0 0 106 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g style={{ mixBlendMode: "hard-light" }}>
            <rect
              x="94.5"
              y="-64.3828"
              width="13"
              height="248"
              transform="rotate(30 94.5 -64.3828)"
              fill="white"
              fillOpacity="0.6"
            />
          </g>
        </svg>
      </div>
      <div className="absolute top-[1px] left-[-19%]">
        <svg
          width="95"
          height="45"
          viewBox="0 0 95 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g style={{ mixBlendMode: "hard-light" }}>
            <rect
              x="83.2422"
              y="-70.8828"
              width="13"
              height="248"
              transform="rotate(30 83.2422 -70.8828)"
              fill="white"
              fillOpacity="0.4"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
