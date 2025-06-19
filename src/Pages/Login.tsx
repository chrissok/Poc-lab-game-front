import { ConnectButton } from "@mysten/dapp-kit";
import "@mysten/dapp-kit/dist/index.css";
import logo from "./big-logo.png";
import bg from "./onboarding-bg-hd.png";
import { useState, useRef, useEffect } from "react";
import useWindowWidth from "../Hooks/useWindowWidth";

const Login: React.FC = () => {
  const [bgLoaded, setBgLoaded] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const bgRef = useRef<HTMLImageElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const isMobile = useWindowWidth();

  // Log screen and window information for debugging
  console.log("=== SCREEN DEBUG INFO ===");
  console.log("Screen width:", screen.width);
  console.log("Screen height:", screen.height);
  console.log("Screen availWidth:", screen.availWidth);
  console.log("Screen availHeight:", screen.availHeight);
  console.log("Window innerWidth:", window.innerWidth);
  console.log("Window innerHeight:", window.innerHeight);
  console.log("Device pixel ratio:", window.devicePixelRatio);
  console.log("Is mobile:", isMobile);
  console.log("User agent:", navigator.userAgent);
  console.log("==========================");
  useEffect(() => {
    // Check if images are already loaded (from cache)
    if (bgRef.current) {
      if (bgRef.current.complete && bgRef.current.naturalWidth > 0) {
        setBgLoaded(true);
      }
    }
    if (logoRef.current) {
      if (logoRef.current.complete && logoRef.current.naturalWidth > 0) {
        setLogoLoaded(true);
      }
    }
  }, []);

  return (
    <div className="flex justify-center items-center h-screen flex-col relative overflow-hidden">
      {/* Always render images, but hide them when loading */}
      <img
        ref={bgRef}
        className="absolute w-screen h-screen object-cover z-[-10]"
        src={bg}
        onLoad={() => {
          setBgLoaded(true);
          console.log("BG loaded");
        }}
        onError={() => {
          setBgLoaded(true);
          console.log("BG error");
        }}
        alt="Background"
        style={{ display: bgLoaded ? undefined : "none" }}
      />
      <div className="relative flex justify-center items-center w-full">
        <img
          ref={logoRef}
          className={`max-w-[640px] w-[90vw] h-auto object-cover [@media(min-resolution:2dppx)]:max-w-[480px] ${
            isMobile
              ? "[@media(min-resolution:2dppx)]:w-[190px]"
              : "[@media(min-resolution:2dppx)]:w-[15vw]"
          }`}
          src={logo}
          alt="Game Logo"
          onLoad={() => {
            setLogoLoaded(true);
            console.log("Logo loaded");
          }}
          onError={() => {
            setLogoLoaded(true);
            console.log("Logo error");
          }}
          style={{ display: logoLoaded ? undefined : "none" }}
        />
      </div>
      {/* Loading overlay */}
      {(!bgLoaded || !logoLoaded) && (
        <div className="absolute left-0 right-0 flex flex-col justify-center items-center w-full h-full bg-black">
          <span
            className="text-[#FFE432] font-super-comic text-lg mb-2"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "1px",
              WebkitTextStrokeColor: "#632B02",
            }}
          >
            Loading pip...
          </span>
          <div className="flex flex-row gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-[#FFE432] animate-bounce"></div>
            <div className="w-2 h-2 rounded-full bg-[#FFE432] animate-bounce [animation-delay:-.3s]"></div>
            <div className="w-2 h-2 rounded-full bg-[#FFE432] animate-bounce [animation-delay:-.5s]"></div>
          </div>
        </div>
      )}
      {/* Main content */}
      {bgLoaded && logoLoaded && (
        <>
          <div
            className="text-[#FFE432] font-super-comic text-base w-[95vw] text-center my-4 px-4 leading-relaxed sm:text-lg sm:w-[90vw] sm:my-6 sm:px-0 md:text-2xl md:w-[70vw] md:my-8"
            style={{
              textShadow: "0px 1px 0px #000",
              WebkitTextStrokeWidth: "2px",
              WebkitTextStrokeColor: "#632B02",
            }}
          >
            The tower calls the brave and the bold. This is where legends rise.
            Lola's trapped. Mao Mao's laughing. And the tower resets soon.
            Climb. Quest. Stack tokens. Earn before it's gone. Season 1 ends
            fast. Play now — or miss the drop.
          </div>
          <ConnectButton
            style={{
              backgroundColor: "#FFE432",
              fontFamily: "FunnelDisplay-Regular",
              border: "2px solid #632B02",
              color: "#632B02",
              fontWeight: 700,
              marginBottom: 10,
              marginTop: 10,
            }}
          />
        </>
      )}
    </div>
  );
};

export default Login;
