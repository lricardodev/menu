import React from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import type { MenuItemData } from "../types";

interface BentoCardProps {
  item: MenuItemData;
  size?: "normal" | "large";
  onAdd?: (item: MenuItemData) => void;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  item,
  size = "normal",
  onAdd,
}) => {
  const isLarge = size === "large";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      onClick={() => onAdd?.(item)}
      className={`
        group relative overflow-hidden rounded-3xl cursor-pointer
        bg-[#1E1E1E]/90 backdrop-blur-md border border-[#EDEDED]/5
        hover:border-[#C5A059]/30 hover:bg-[#1E1E1E] transition-all duration-500
        ${
          isLarge
            ? "col-span-1 md:col-span-2 row-span-2"
            : "col-span-1 row-span-1"
        }
        flex flex-col
      `}
    >
      {/* Image Section */}
      <div
        className={`relative w-full overflow-hidden ${
          isLarge ? "h-full absolute inset-0 z-0" : "h-48 shrink-0"
        }`}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full bg-[#1E1E1E] flex items-center justify-center">
            <span className="text-[#EDEDED]/40 font-serif italic">
              No Image
            </span>
          </div>
        )}

        {/* Gradient Overlays */}
        <div
          className={`absolute inset-0 bg-gradient-to-t ${
            isLarge
              ? "from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent"
              : "from-[#1E1E1E] to-transparent opacity-80"
          }`}
        />
      </div>

      {/* Content Section */}
      <div
        className={`relative z-10 flex flex-col flex-1 ${
          isLarge ? "p-8 justify-end h-full" : "p-5"
        }`}
      >
        <div className="flex justify-between items-start mb-2">
          <h3
            className={`font-serif text-[#EDEDED] ${
              isLarge ? "text-4xl" : "text-xl"
            } leading-tight drop-shadow-lg`}
          >
            {item.name}
          </h3>
          {/* Price Tag */}
          {!isLarge && (
            <span className="bg-[#C5A059]/20 text-[#C5A059] px-2 py-1 rounded-lg text-sm font-bold backdrop-blur-sm border border-[#C5A059]/20">
              ${item.price}
            </span>
          )}
        </div>

        {isLarge && (
          <div className="mb-4">
            <span className="text-3xl font-sans text-[#C5A059] font-medium drop-shadow-md">
              ${item.price}
            </span>
          </div>
        )}

        <p
          className={`font-sans text-[#EDEDED]/80 font-light ${
            isLarge ? "text-lg line-clamp-3 mb-6" : "text-sm line-clamp-2 mb-4"
          } drop-shadow-md`}
        >
          {item.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {item.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className={`
                text-[10px] uppercase tracking-wider px-2 py-1 rounded-full backdrop-blur-md border border-[#EDEDED]/10
                ${
                  tag.text.toLowerCase().includes("picante")
                    ? "text-red-200 bg-red-900/40"
                    : "text-[#EDEDED]/60 bg-[#EDEDED]/5"
                }
              `}
            >
              {tag.text}
            </span>
          ))}
        </div>

        {/* Add Button (Visible on Hover for large, always for small but subtle) */}
        <button
          className={`
            absolute bottom-4 right-4 p-3 rounded-full
            bg-[#C5A059] text-[#0a0a0a] shadow-lg shadow-[#C5A059]/20
            transform transition-all duration-300
            ${
              isLarge
                ? "translate-y-20 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                : "scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100"
            }
          `}
        >
          <Plus size={20} strokeWidth={2.5} />
        </button>
      </div>
    </motion.div>
  );
};
