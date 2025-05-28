import Player from "./Player";
import PlayerMobile from "./PlayerMobile";
import useWindowWidth from "@/Hooks/useWindowWidth";

const Layout = () => {
  const isMobile = useWindowWidth();

  return <>{isMobile ? <PlayerMobile /> : <Player />}</>;
};

export default Layout;
