import { useState } from "react";
import type { MenuItemData } from "../types";

interface CustomizationModalProps {
  isOpen: boolean;
  item: MenuItemData | null;
  onClose: () => void;
  onAddToCart: (
    item: MenuItemData,
    customizations: string[],
    finalPrice: number
  ) => void;
}

const CustomizationModal = ({
  isOpen,
  item,
  onClose,
  onAddToCart,
}: CustomizationModalProps) => {
  const [protein, setProtein] = useState("none");
  const [spice, setSpice] = useState("mild");
  const [preferences, setPreferences] = useState<string[]>([]);
  const calculatePrice = () => {
    if (!item) return 0;
    let price = item.price;
    if (protein !== "none") price += 4;
    if (preferences.includes("extra-cheese")) price += 2;
    return price;
  };

  const currentPrice = calculatePrice();

  const handleModalSubmit = () => {
    if (!item) return;

    const customizations = [];

    if (protein !== "none") {
      const proteinNames: Record<string, string> = {
        chicken: "Pollo a la parrilla",
        shrimp: "Camarones",
        salmon: "Salmón",
      };
      customizations.push(proteinNames[protein]);
    }

    if (spice !== "mild") {
      const spiceNames: Record<string, string> = {
        medium: "Nivel medio",
        hot: "Picante",
      };
      customizations.push(spiceNames[spice]);
    }

    preferences.forEach((pref) => {
      if (pref === "extra-cheese") customizations.push("Extra queso");
      if (pref === "gluten-free") customizations.push("Sin gluten");
      if (pref === "less-salt") customizations.push("Menos sal");
    });

    onAddToCart(item, customizations, currentPrice);
    onClose();
  };

  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-playfair text-xl font-semibold text-slate-800">
              {item.name}
            </h3>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 text-2xl"
            >
              &times;
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-slate-700 mb-3">
                Agregar Proteína (+$4)
              </h4>
              <div className="space-y-2">
                {[
                  { value: "none", label: "Sin proteína adicional" },
                  { value: "chicken", label: "Pollo a la parrilla (+$4)" },
                  { value: "shrimp", label: "Camarones (+$4)" },
                  { value: "salmon", label: "Salmón (+$4)" },
                ].map((opt) => (
                  <label key={opt.value} className="flex items-center">
                    <input
                      type="radio"
                      name="protein"
                      checked={protein === opt.value}
                      onChange={() => setProtein(opt.value)}
                      className="mr-2"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-700 mb-3">
                Nivel de Picante
              </h4>
              <div className="space-y-2">
                {[
                  { value: "mild", label: "Suave" },
                  { value: "medium", label: "Medio" },
                  { value: "hot", label: "Picante" },
                ].map((opt) => (
                  <label key={opt.value} className="flex items-center">
                    <input
                      type="radio"
                      name="spice"
                      checked={spice === opt.value}
                      onChange={() => setSpice(opt.value)}
                      className="mr-2"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-700 mb-3">
                Preferencias Especiales
              </h4>
              <div className="space-y-2">
                {[
                  { value: "extra-cheese", label: "Extra queso (+$2)" },
                  { value: "gluten-free", label: "Sin gluten" },
                  { value: "less-salt", label: "Menos sal" },
                ].map((opt) => (
                  <label key={opt.value} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={preferences.includes(opt.value)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setPreferences([...preferences, opt.value]);
                        } else {
                          setPreferences(
                            preferences.filter((p) => p !== opt.value)
                          );
                        }
                      }}
                      className="mr-2"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-200">
            <div className="text-lg font-semibold text-slate-800">
              Precio: <span>${currentPrice.toFixed(2)}</span>
            </div>
            <button
              onClick={handleModalSubmit}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg font-medium transition-colors cursor-pointer"
            >
              Agregar al Pedido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomizationModal;
