import { ConnectButton } from "@mysten/dapp-kit";
import "@mysten/dapp-kit/dist/index.css";
import logo from "./big-logo.png";
import bg from "./login-bg.png";

const Login: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-screen flex-col relative">
      <img src={bg} className="absolute w-screen h-screen -z-10 object-cover" />
      <img className="" width={640} height={690} src={logo} />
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
