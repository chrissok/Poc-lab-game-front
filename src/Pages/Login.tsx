import { ConnectButton } from "@mysten/dapp-kit";
import "@mysten/dapp-kit/dist/index.css";
import logo from "./big-logo.png";
import bg from "./onboarding-bg-hd.png";
import { useState } from "react";

const Login: React.FC = () => {
  const [bgLoaded, setBgLoaded] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  return (
    <div className="flex justify-center items-center h-screen flex-col relative overflow-hidden">
      {/* Background image with loading pip... */}
      {!bgLoaded && (
        <div className="absolute w-screen h-screen flex flex-col justify-center items-center z-[-10] bg-black/80">
          <div className="flex flex-col items-center">
            <span
              className="text-white font-super-comic text-2xl mb-2"
              style={{
                textShadow: "0px 1px 0px #000",
                WebkitTextStrokeWidth: "1px",
                WebkitTextStrokeColor: "#000",
              }}
            >
              Loading pip...
            </span>
            <div className="flex flex-row gap-2 mt-2">
              <div className="w-3 h-3 rounded-full bg-white animate-bounce"></div>
              <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:-.3s]"></div>
              <div className="w-3 h-3 rounded-full bg-white animate-bounce [animation-delay:-.5s]"></div>
            </div>
          </div>
        </div>
      )}
      <img
        className="absolute w-screen h-screen object-cover z-[-10]"
        src={bg}
        style={{ display: bgLoaded ? undefined : "none" }}
        onLoad={() => setBgLoaded(true)}
        onError={() => setBgLoaded(true)}
        alt="Background"
      />
      {/* Logo image with loading pip... */}
      <div className="relative flex justify-center items-center w-full">
        {!logoLoaded && (
          <div className="absolute left-0 right-0 flex flex-col justify-center items-center w-full h-full">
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
        <img
          className="max-w-[640px] w-[80vw] h-auto object-cover [@media(min-resolution:2dppx)]:max-w-[480px] [@media(min-resolution:2dppx)]:w-[15vw]"
          src={logo}
          alt="Game Logo"
          style={{ display: logoLoaded ? undefined : "none" }}
          onLoad={() => setLogoLoaded(true)}
          onError={() => setLogoLoaded(true)}
        />
      </div>
      <div
        className="text-[#FFE432] font-super-comic text-lg w-[90vw] text-center my-6 sm:text-2xl sm:w-[70vw] sm:my-8"
        style={{
          textShadow: "0px 1px 0px #000",
          WebkitTextStrokeWidth: "2px",
          WebkitTextStrokeColor: "#632B02",
        }}
      >
        The tower calls the brave and the bold. This is where legends rise.
        Lola's trapped. Mao Mao's laughing. And the tower resets soon. Climb.
        Quest. Stack tokens. Earn before it's gone. Season 1 ends fast. Play now
        — or miss the drop.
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
    </div>
  );
};

export default Login;
