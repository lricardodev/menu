import type { MenuItemData } from "../types";

interface MenuItemProps {
  item: MenuItemData;
  onClick: () => void;
  bgClass: string;
}

const MenuItem = ({ item, onClick, bgClass }: MenuItemProps) => (
  <div
    onClick={onClick}
    className={`${bgClass} p-6 rounded-lg shadow-sm cursor-pointer transition-all hover:shadow-md hover:scale-[1.02]`}
  >
    <div className="flex justify-between items-start mb-3">
      <h3 className="font-semibold text-slate-800 text-lg">{item.name}</h3>
      <span
        className={`font-semibold text-lg ${item.tags[0].colorClass.replace(
          "700",
          "600"
        )}`}
      >
        ${item.price}
      </span>
    </div>
    <p className="text-slate-600 text-sm mb-3">{item.description}</p>
    <div className={`flex items-center text-xs ${item.tags[0].colorClass}`}>
      <div
        className={`w-3 h-3 ${item.tags[0].bgClass} rounded-full mr-2`}
      ></div>
      {item.tags[0].text}
    </div>
  </div>
);

export default MenuItem;
