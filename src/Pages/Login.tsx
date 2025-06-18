import { ConnectButton } from "@mysten/dapp-kit";
import "@mysten/dapp-kit/dist/index.css";
import logo from "./big-logo.png";
import bg from "./onboarding-bg-hd.png";

const Login: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-screen flex-col relative overflow-hidden">
      <img
        className="absolute w-screen h-screen object-cover z-[-10]"
        src={bg}
      />
      <img
        className="max-w-[640px] w-[80vw] h-auto object-cover [@media(min-resolution:2dppx)]:max-w-[480px] [@media(min-resolution:2dppx)]:w-[15vw]"
        src={logo}
        alt="Game Logo"
      />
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
