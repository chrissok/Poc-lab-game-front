import { ConnectButton } from "@mysten/dapp-kit";
import "@mysten/dapp-kit/dist/index.css";
import logo from "./big-logo.png";
import bg from "./login-bg.png";
import useDisplayScale from "@/Hooks/useDisplayScale";

const Login: React.FC = () => {
  useDisplayScale();

  return (
    <div className="flex justify-center items-center h-screen flex-col relative">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `url(${bg}) center center / cover no-repeat fixed`,
          minHeight: "100vh",
          minWidth: "100vw",
        }}
      />
      <img
        className="max-w-[640px] w-[80vw] h-auto object-contain"
        src={logo}
        alt="Game Logo"
      />
      <div
        className="text-[#FFE432] font-super-comic text-2xl w-[70vw] text-center my-8"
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
