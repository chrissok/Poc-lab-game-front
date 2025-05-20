import Modal from "@/Components/Modal";
import { useState } from "react";
import GoldWidget from "../Home/GoldWidget";
import ProfileWidgetMobile from "../Home/ProfileWidgetMobile";
import Settings from "./Settings";
import settings from "./settings.svg";

function TopNavBarMobile() {
  const [openProfile, setOpenProfile] = useState(false);

  return (
    <div className="flex p-2 items-center justify-between gap-4">
      <ProfileWidgetMobile />
      <GoldWidget />
      <img
        src={settings}
        className="hover:cursor-pointer"
        onClick={() => setOpenProfile(true)}
      />
      <Modal
        isOpen={openProfile}
        closeModal={() => setOpenProfile(false)}
        wrapperStyle="w-[350px] h-[550px] bg-white rounded-xl"
      >
        <Settings />
      </Modal>
    </div>
  );
}

export default TopNavBarMobile;
