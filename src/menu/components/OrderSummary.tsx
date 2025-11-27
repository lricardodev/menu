import type { CartItem } from "../types";

interface OrderSummaryProps {
  cart: CartItem[];
  onRemoveItem: (id: number) => void;
  total: number;
}

const OrderSummary = ({ cart, onRemoveItem, total }: OrderSummaryProps) => {
  return (
    <div className="sticky top-8">
      <div className="bg-[#1E1E1E]/90 backdrop-blur-md rounded-3xl shadow-2xl border border-[#EDEDED]/5 p-6">
        <h3 className="font-serif text-2xl text-[#EDEDED] mb-6 border-b border-[#EDEDED]/10 pb-4">
          Tu Pedido
        </h3>

        <div className="space-y-3 mb-6 max-h-64 overflow-y-auto custom-scrollbar">
          {cart.length === 0 ? (
            <div className="text-[#EDEDED]/40 text-center py-8">
              <div className="text-4xl mb-2 opacity-50">🍽️</div>
              <p className="font-light text-sm">
                Selecciona items del menú para comenzar tu pedido
              </p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="border border-[#EDEDED]/10 rounded-xl p-4 bg-[#0a0a0a]/30"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-[#EDEDED] text-sm">
                    {item.name}
                  </h4>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-[#EDEDED]/40 hover:text-red-400 text-lg transition-colors"
                  >
                    ×
                  </button>
                </div>
                {item.customizations.length > 0 && (
                  <div className="text-xs text-[#EDEDED]/60 mb-2 italic">
                    {item.customizations.join(", ")}
                  </div>
                )}
                <div className="text-right font-medium text-[#C5A059]">
                  ${item.price.toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#EDEDED]/10 pt-6">
          <div className="flex justify-between items-center text-xl font-serif text-[#EDEDED]">
            <span>Total:</span>
            <span className="text-[#C5A059]">${total.toFixed(2)}</span>
          </div>
          <button className="w-full mt-6 py-4 bg-[#C5A059] hover:bg-[#C5A059]/90 text-[#0a0a0a] font-bold rounded-xl transition-colors shadow-lg shadow-[#C5A059]/20">
            Confirmar Pedido
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
