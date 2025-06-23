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

function NavBar({ routes }: { routes: Route[] }) {
  const [openProfile, setOpenProfile] = useState(false);
  const [openRules, setOpenRules] = useState(false);
  const location = useLocation();

  return (
    <>
      <div className="fixed top-0 left-0 bg-white w-full h-[80px] flex items-center px-4 justify-between z-[1000]">
        {/* Left: Logo and profile */}
        <div className="flex gap-6 items-center w-fit">
          <div className="mb-[-40px]">
            <img
              src={logo}
              width={80}
              height={80}
              className="object-scale-down w-[94px] h-[101px] min-w-[94px]"
            />
          </div>
          <ProfileWidget />
        </div>

        {/* Center: Routes nav - absolutely centered */}
        <div className="flex justify-center px-5 gap-8 ml-[5%]">
          {routes.map((route, index) => {
            const isActive = location.pathname === route.route;
            return (
              <Link to={route.route} className="text-centert" key={index}>
                {route.label === "Tower Challenge" ? (
                  <WeeklyChallengeButton
                    isActive={location.pathname === "/tower"}
                  />
                ) : (
                  <div className="flex flex-col items-center group">
                    <div
                      className={`flex items-center justify-center gap-1 font-super-comic text-xl 
                      } ${
                        isActive
                          ? "text-blue-600"
                          : "group-hover:text-blue-600 group"
                      }`}
                    >
                      <div className={`whitespace-nowrap mt-3`}>
                        {route.label}
                      </div>
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </div>

        <div className="w-[20%] flex justify-end items-center gap-x-4">
          <div
            className="text-white font-super-comic hover:bg-blue-500 text-xl p-3 rounded-lg  
						border-2 border-slate-700  bg-pip-blue-base
						cursor-pointer hover:scale-[1.03] transition-all duration-300 ease-in-out text-nowrap"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#000",
            }}
            onClick={() => setOpenRules(true)}
          >
            How to play
          </div>
          <img
            src={settings}
            className="hover:cursor-pointer"
            onClick={() => setOpenProfile(true)}
          />
        </div>
      </div>

      <Modal
        isOpen={openProfile}
        closeModal={() => setOpenProfile(false)}
        wrapperStyle="w-[480px] h-[580px] bg-white rounded-xl"
      >
        <Settings />
      </Modal>
      <Modal
        isOpen={openRules}
        closeModal={() => setOpenRules(false)}
        wrapperStyle="w-[480px] h-[626px] bg-white rounded-xl"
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
      className={`p-3 w-[290px] h-[48px] bg-pip-yellow-base hover:bg-pip-yellow-tint
		transition-all duration-300 ease-in-out
		 border-pip-yellow-dark border-[2px] rounded-xl relative overflow-hidden ${
       isActive ? "text-yellow-700" : "group-hover:text-blue-600 group"
     }`}
    >
      <div className={`${Fonts.pip.super_cartoon.h4} text-center`}>
        Tower Challenge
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
