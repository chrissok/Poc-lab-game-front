import { Events } from "@/TwClassnames/Events";
import { Fonts } from "@/TwClassnames/Fonts";

function Button({
  onClick,
  label,
  disabled = false,
  className,
}: {
  onClick: VoidFunction;
  label: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`p-3 w-[290px] h-[48px] bg-pip-yellow-base
				transition-all duration-300 ease-in-out rounded-xl relative  justify-center
				items-center flex text-pip-yellow-dark ${
          disabled
            ? "opacity-50 cursor-not-allowed"
            : `${Events.Hover} hover:bg-pip-yellow-tint`
        } ${className}`}
      onClick={() => !disabled && onClick()}
    >
      <div className={`${Fonts.pip.h3.bold}`}>{label}</div>
      <div className="absolute top-[-1px] left-[-18%]">
        <svg
          width="106"
          height="45"
          viewBox="0 0 106 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g style={{ mixBlendMode: "hard-light" }}>
            <rect
              x="94.5"
              y="-64.3828"
              width="13"
              height="248"
              transform="rotate(30 94.5 -64.3828)"
              fill="white"
              fillOpacity="0.6"
            />
          </g>
        </svg>
      </div>
      <div className="absolute top-[1px] left-[-19%]">
        <svg
          width="95"
          height="45"
          viewBox="0 0 95 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g style={{ mixBlendMode: "hard-light" }}>
            <rect
              x="83.2422"
              y="-70.8828"
              width="13"
              height="248"
              transform="rotate(30 83.2422 -70.8828)"
              fill="white"
              fillOpacity="0.4"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default Button;
