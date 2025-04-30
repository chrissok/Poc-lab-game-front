import usePlayer from "@/Hooks/usePlayer";
import { Fonts } from "@/TwClassnames/Fonts";
import focusIcon from "./focus-icon.png";
import { useState } from "react";
import Modal from "@/Components/Modal";
import { tw } from "@/Utils/tailwindIntel";
import { Events } from "@/TwClassnames/Events";

function FocusProgressBar() {
  const { player } = usePlayer();

  const focus = player.resources.focus;
  const max_focus = player.resources.max_focus;
  const focusPercentage = Math.min((focus / max_focus) * 100, 100);

  const [openFocusModal, setOpenFocusModal] = useState(false);

  return (
    <>
      <div className="flex items-center gap-1">
        <div className="w-[200px] h-[20px] border-[2px] border-pip-white relative rounded-[100px]">
          {/* Current Focus */}
          <div
            className="absolute left-0 top-0 h-full bg-[#C156E9] transition-all duration-300 ease-in-out rounded-[100px]"
            style={{ width: `${focusPercentage}%` }}
          />
          {/* Empty background */}
          <div className="w-full h-full bg-[#F8E4FF] rounded-[100px]" />
          <div className="absolute top-0 left-[35px]">
            <svg
              width="71"
              height="18"
              viewBox="0 0 71 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g opacity="0.6">
                <rect
                  width="18"
                  height="100"
                  transform="translate(57.4062 -43.1719) rotate(45)"
                  fill="white"
                />
              </g>
            </svg>
          </div>
          <div className="absolute top-0 left-[10px]">
            <svg
              width="71"
              height="18"
              viewBox="0 0 71 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g opacity="0.4">
                <rect
                  width="18"
                  height="100"
                  transform="translate(57.4062 -43.1719) rotate(45)"
                  fill="white"
                />
              </g>
            </svg>
            <div className="flex items-center absolute top-0 w-[70px] left-[90%]">
              <div className={`${Fonts.pip.caption.medium} text-[#470062]`}>
                {focusPercentage} /
              </div>
              <div className={`${Fonts.pip.caption.medium} text-[#470062]`}>
                100
              </div>
            </div>
            <img
              src={focusIcon}
              className="absolute top-[-10px] left-[-25px]"
            />
          </div>
        </div>
        <div
          className="rounded-full border-[2px] font-funnel-bold border-pip-gray-200
				bg-white h-[20px] flex items-center p-1 hover:bg-pip-gray-200 hover:cursor-pointer"
          onClick={() => setOpenFocusModal(true)}
        >
          +
        </div>
      </div>
      <Modal
        isOpen={openFocusModal}
        closeModal={() => setOpenFocusModal(false)}
        wrapperStyle={tw`bg-white p-8 rounded-3xl w-[488px] h-fit`}
      >
        <div className="flex justify-center items-center flex-col">
          <p className="font-funnel-bold text-lg">Pay to refresh focus??</p>
          <div
            className={`bg-pip-yellow-base mt-2 rounded-lg text-center
              hover:bg-[#E6E6E6] ${Events.Hover}
					  transition-all duration-300 ease-in-out
					w-full h-[34px] border-pip-yellow-dark border-[2px]s flex items-center justify-center`}
          >
            <svg
              width="101"
              height="34"
              viewBox="0 0 101 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-[0.7%]"
            >
              <g style={{ mixBlendMode: "hard-light" }}>
                <rect
                  x="89.7417"
                  y="-69.8828"
                  width="13"
                  height="248"
                  transform="rotate(30 89.7417 -69.8828)"
                  fill="white"
                  fillOpacity="0.4"
                />
              </g>
            </svg>

            <svg
              width="113"
              height="34"
              viewBox="0 0 113 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute left-[1%]"
            >
              <g style={{ mixBlendMode: "hard-light" }}>
                <rect
                  x="101"
                  y="-63.3828"
                  width="13"
                  height="248"
                  transform="rotate(30 101 -63.3828)"
                  fill="white"
                  fillOpacity="0.6"
                />
              </g>
            </svg>

            <p
              className={`${Fonts.Headings.Subtitle.Book} text-pip-yellow-dark py-2`}
            >
              Refresh
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}

export default FocusProgressBar;
