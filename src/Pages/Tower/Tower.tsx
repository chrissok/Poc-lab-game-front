import useWindowWidth from "@/Hooks/useWindowWidth";
import TowerLayoutMobile from "./TowerLayoutMobile";
import TowerLayout from "./TowerLayout";

function Tower() {
  const isMobile = useWindowWidth();
  return <>{isMobile ? <TowerLayoutMobile /> : <TowerLayout />}</>;
}

export default Tower;
