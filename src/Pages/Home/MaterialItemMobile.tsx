import brick from "./brick.svg";
import rock from "./rock.svg";
import water from "./water.svg";
import wood from "./wood.svg";
import metal from "./metal.svg";

const images: { [key: string]: string } = {
  Brick: brick,
  Rock: rock,
  Water: water,
  Wood: wood,
  Metal: metal,
};

interface Material {
  id: number;
  name: string;
  quantity: number;
  rarity: string;
}

interface MaterialItemMobileProps {
  material: Material;
}

const MaterialItemMobile = ({ material }: MaterialItemMobileProps) => {
  return (
    <div className="bg-[#EBF8FF] border-2 border-x-pip-gray-200 rounded-lg p-3 flex flex-col items-center w-[120px]">
      <img
        src={images[material.name]}
        alt={material.name}
        className="h-16 w-16"
      />
      <h2
        className="text-lg font-bold font-super-comic mt-2 text-[#3E3E3E]"
        style={{
          textShadow: "1px 1px 0px #fff",
        }}
      >
        {material.name}
      </h2>
      <div className="flex flex-col justify-between w-full mt-3 px-2">
        <div className="flex flex-col items-center">
          <p className="font-bold text-gray-500 text-xs">RARITY</p>
          <p className="font-funnel-regular text-sm">{material.rarity}</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-bold text-gray-500 text-xs">AMOUNT</p>
          <p className="font-funnel-regular text-sm">{material.quantity}</p>
        </div>
      </div>
    </div>
  );
};

export default MaterialItemMobile;
