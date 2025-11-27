import type { MenuItemData } from "../types";
import MenuItem from "./MenuItem";

interface MenuSectionProps {
  title: string;
  description: string;
  items: MenuItemData[];
  borderColor: string;
  bgGradient: string;
  onItemClick: (item: MenuItemData) => void;
}

const MenuSection = ({
  title,
  description,
  items,
  borderColor,
  bgGradient,
  onItemClick,
}: MenuSectionProps) => {
  return (
    <section>
      <div
        className={`border-l-4 ${borderColor} pl-6 py-4 mb-6 bg-white rounded-lg shadow-sm`}
      >
        <h2 className="font-playfair text-2xl font-semibold text-slate-800 mb-2">
          {title}
        </h2>
        <p className="text-slate-600">{description}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item) => (
          <MenuItem
            key={item.id}
            item={item}
            onClick={() => onItemClick(item)}
            bgClass={bgGradient}
          />
        ))}
      </div>
    </section>
  );
};

export default MenuSection;
