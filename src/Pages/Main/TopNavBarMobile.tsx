import GoldWidget from "../Home/GoldWidget";
import ProfileWidgetMobile from "../Home/ProfileWidgetMobile";

function TopNavBarMobile() {
  return (
    <div className="flex p-2 items-center">
      <ProfileWidgetMobile />
      <GoldWidget />
    </div>
  );
}

export default TopNavBarMobile;
