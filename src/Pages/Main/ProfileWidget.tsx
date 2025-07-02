import { Fonts } from "@/TwClassnames/Fonts";
import useXp from "@/Hooks/useXp";
import { useState, useEffect } from "react";
import Modal from "@/Components/Modal";
import { Events } from "@/TwClassnames/Events";
import { tw } from "@/Utils/tailwindIntel";
import LevelUpLayout from "../Home/LevelUp/LevelUpLayout";
import { useLocation, useNavigate } from "react-router-dom";
import { truncateAddress } from "@/Utils/format";
import { toast } from "react-hot-toast";
import CopySvg from "./CopySvg";
import useFetchPlayer from "@/Hooks/useFetchPlayer";

function ProfileWidget() {
  const { player, refetch } = useFetchPlayer();
  const [openModal, setOpenModal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const { percentage, levels } = useXp(player?.level || 0, player?.xp || 0);
  useEffect(() => {
    if (levels >= 1 && location.pathname === "/") {
      setOpenModal(true);
    }
  }, [player, levels, location.pathname]);

  const handleIconClick = () => {
    if (levels >= 1 && location.pathname === "/") {
      setOpenModal(true);
    }
    if (location.pathname === "/tower") {
      navigate("/");
    }
  };

  return (
    <>
      <div className="p-1 pr-3 flex rounded-3xl items-center bg-pip-blue-base border-pip-blue-dark w-[163px] gap-2 h-[48px] border-[2px]">
        {/* <div className="rounded-full bg-pip-white w-[36px] h-[36px]"></div> */}
        <div className="rounded-full mr-2"></div>
        <div className="flex flex-col justify-center">
          <div className="flex items-center justify-between">
            <div
              className={`${Fonts.Text.Paragraph.Bold} text-pip-white h-[21px] flex`}
            >
              {truncateAddress(player?.id || "")}
              <button
                onClick={() => {
                  navigator.clipboard.writeText(player?.id || "");
                  toast.success("Address copied to clipboard!");
                }}
                className="ml-1 hover:opacity-80 transition-opacity"
                title="Copy address"
              >
                <CopySvg />
              </button>
            </div>
            {levels >= 1 && (
              <div
                className={`${Fonts.Text.Medium} text-bg-med bg-red-600 w-[12px] h-[12px] rounded-full
								p-2 ${Events.Hover} hover:bg-red-400 flex items-center justify-center`}
                onClick={handleIconClick}
              >
                !
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div className={`${Fonts.Text.Book} text-pip-white opacity-80`}>
              {player?.level}
            </div>
            <div className="flex items-center">
              {/* Level progress bar */}
              <div className="h-[10px] w-[56px] bg-pip-yellow-tint rounded-md">
                {/* Filled portion based on progressPercentage */}
                <div
                  className="h-[10px] bg-pip-yellow-base rounded-md"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={openModal}
        closeModal={() => setOpenModal(false)}
        wrapperStyle={tw`bg-white rounded-3xl w-[488px] h-fit [@media(min-resolution:1.25dppx)]:p-2 p-5`}
        disableClose={true}
      >
        {openModal && (
          <LevelUpLayout
            onSuccess={async () => {
              setOpenModal(false);
              await refetch();
            }}
            levels={levels}
            percentage={percentage}
          />
        )}
      </Modal>
    </>
  );
}

export default ProfileWidget;
