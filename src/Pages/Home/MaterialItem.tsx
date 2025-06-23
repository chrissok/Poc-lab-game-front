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

interface MaterialItemProps {
  material: Material;
}

const MaterialItem = ({ material }: MaterialItemProps) => {
  return (
    <div className="bg-[#EBF8FF] border-2 border-x-pip-gray-200 rounded-lg p-4 flex flex-col items-center w-[192px]">
      <img
        src={images[material.name]}
        alt={material.name}
        className="h-24 w-24"
      />
      <h2
        className="text-2xl font-bold font-super-comic mt-2 text-[#3E3E3E]"
        style={{
          textShadow: "2px 2px 0px #fff",
        }}
      >
        {material.name}
      </h2>
      <div className="flex justify-between w-full mt-4 px-4">
        <div className="flex flex-col items-center">
          <p className="font-bold text-gray-500 text-sm">RARITY</p>
          <p className="font-funnel-regular">{material.rarity}</p>
        </div>
        <div className="flex flex-col items-center">
          <p className="font-bold text-gray-500 text-sm">AMOUNT</p>
          <p className="font-funnel-regular">{material.quantity}</p>
        </div>
      </div>
    </div>
  );
};

export default MaterialItem;
