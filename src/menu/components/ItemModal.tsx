import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus } from "lucide-react";
import type { MenuItemData } from "../types";

interface ItemModalProps {
  item: MenuItemData | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({
  item,
  isOpen,
  onClose,
}) => {
  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="fixed inset-x-4 bottom-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 
                       w-auto md:w-[600px] max-h-[85vh] overflow-y-auto
                       bg-[#1E1E1E] border border-[#EDEDED]/10 rounded-3xl shadow-2xl z-50
                       flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 rounded-full text-white/80 transition-colors z-10"
            >
              <X size={20} />
            </button>

            {/* Image Header */}
            {item.image && (
              <div className="relative h-64 md:h-72 w-full shrink-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-transparent to-transparent" />
              </div>
            )}

            {/* Content */}
            <div className="p-6 md:p-8 space-y-6">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h2 className="font-serif text-3xl text-[#EDEDED]">
                    {item.name}
                  </h2>
                  <span className="font-sans text-xl text-[#C5A059] font-medium">
                    ${item.price}
                  </span>
                </div>
                <p className="text-[#EDEDED]/80 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-xs uppercase tracking-wider border border-[#EDEDED]/10 text-[#EDEDED]/70 bg-[#EDEDED]/5"
                  >
                    {tag.text}
                  </span>
                ))}
              </div>

              {/* Customization (Mock) */}
              <div className="space-y-4 pt-4 border-t border-[#EDEDED]/10">
                <h3 className="font-serif text-lg text-[#EDEDED]">
                  Personalizar
                </h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 rounded-xl bg-[#EDEDED]/5 border border-[#EDEDED]/5 cursor-pointer hover:bg-[#EDEDED]/10 transition-colors">
                    <input
                      type="checkbox"
                      className="accent-[#C5A059] w-5 h-5"
                    />
                    <span className="text-[#EDEDED]/80">Extra Queso (+$2)</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-xl bg-[#EDEDED]/5 border border-[#EDEDED]/5 cursor-pointer hover:bg-[#EDEDED]/10 transition-colors">
                    <input
                      type="checkbox"
                      className="accent-[#C5A059] w-5 h-5"
                    />
                    <span className="text-[#EDEDED]/80">Sin Gluten (+$1)</span>
                  </label>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="pt-6 mt-4 flex items-center gap-4">
                <div className="flex items-center gap-4 bg-[#EDEDED]/5 rounded-xl p-1 border border-[#EDEDED]/10">
                  <button className="p-3 hover:bg-[#EDEDED]/10 rounded-lg text-[#EDEDED] transition-colors">
                    <Minus size={18} />
                  </button>
                  <span className="font-medium text-lg w-4 text-center text-[#EDEDED]">
                    1
                  </span>
                  <button className="p-3 hover:bg-[#EDEDED]/10 rounded-lg text-[#EDEDED] transition-colors">
                    <Plus size={18} />
                  </button>
                </div>
                <button className="flex-1 py-4 bg-[#C5A059] hover:bg-[#C5A059]/90 text-[#0a0a0a] font-bold rounded-xl transition-colors">
                  Agregar al Pedido • ${item.price}
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
