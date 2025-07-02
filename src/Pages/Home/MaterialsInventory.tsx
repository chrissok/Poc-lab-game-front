import { useState } from "react";
import MaterialItem from "./MaterialItem";

// Materials data with images
const materials = [
  {
    id: 1,
    name: "Brick",
    quantity: 15,
    rarity: "Common",
    status: "Claimed",
  },
  { id: 2, name: "Rock", quantity: 8, rarity: "Common", status: "Claimed" },
  {
    id: 3,
    name: "Water",
    quantity: 12,
    rarity: "Uncommon",
    status: "Unclaimed",
  },
  { id: 4, name: "Wood", quantity: 10, rarity: "Common", status: "Claimed" },
  { id: 5, name: "Metal", quantity: 6, rarity: "Rare", status: "Unclaimed" },
];

const MaterialsInventory = () => {
  const [activeTab, setActiveTab] = useState("Claimed");

  const filteredMaterials = materials.filter(
    (material) => material.status === activeTab
  );

  return (
    <div className="h-full w-full">
      <h1 className="text-2xl font-bold text-center font-super-comic">
        Crafting Inventory
      </h1>
      <div className="flex justify-center my-4">
        <div className="inline-flex p-0.5">
          <button
            className={`px-8 py-2 text-lg font-funnel-bold relative z-10 transition-all duration-200 ${
              activeTab === "Claimed"
                ? "bg-green-600 text-white rounded-full shadow-[0px_8px_16px_0px_rgba(113,113,113,0.20)]"
                : "bg-transparent text-gray-600 border-2 border-gray-600 rounded-l-full border-r-0"
            }`}
            onClick={() => setActiveTab("Claimed")}
          >
            Claimed
          </button>
          <button
            className={`px-8 py-2 text-lg font-funnel-bold relative z-10 transition-all duration-200 ${
              activeTab === "Unclaimed"
                ? "bg-green-600 text-white rounded-full ml-[-17px] shadow-[0px_8px_16px_0px_rgba(113,113,113,0.20)]"
                : "text-gray-600 border-2 border-gray-600 border-l-0 ml-[-17px] rounded-r-full"
            }`}
            onClick={() => setActiveTab("Unclaimed")}
          >
            Unclaimed
          </button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-8 mt-4">
        {filteredMaterials.map((material) => (
          <MaterialItem key={material.id} material={material} />
        ))}
      </div>
    </div>
  );
};

export default MaterialsInventory;
