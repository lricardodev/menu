import { useState } from "react";
import type { MenuItemData, CartItem } from "./types";
import { MENU_ITEMS } from "./data";
import Header from "./components/Header";
import MenuSection from "./components/MenuSection";
import OrderSummary from "./components/OrderSummary";
import CustomizationModal from "./components/CustomizationModal";

const Menu = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<MenuItemData | null>(null);

  const openCustomization = (item: MenuItemData) => {
    setCurrentItem(item);
    setIsModalOpen(true);
  };

  const addToCart = (
    item: MenuItemData,
    customizations: string[] = [],
    finalPrice?: number
  ) => {
    const newItem: CartItem = {
      id: Date.now(),
      name: item.name,
      price: finalPrice || item.price,
      category: item.category,
      customizations,
    };
    setCart([...cart, newItem]);
    setIsModalOpen(false);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-slate-50 font-inter">
      <Header />

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Menu Section */}
          <div className="lg:col-span-2 space-y-12">
            <MenuSection
              title="Entradas"
              description="Para comenzar tu experiencia culinaria"
              items={MENU_ITEMS.filter((i) => i.category === "appetizers")}
              borderColor="border-emerald-500"
              bgGradient="bg-gradient-to-br from-emerald-50 to-emerald-100"
              onItemClick={addToCart}
            />

            <MenuSection
              title="Pastas"
              description="Hechas frescas diariamente en nuestra cocina"
              items={MENU_ITEMS.filter((i) => i.category === "pasta")}
              borderColor="border-amber-500"
              bgGradient="bg-gradient-to-br from-amber-50 to-amber-100"
              onItemClick={openCustomization}
            />

            <MenuSection
              title="Postres"
              description="El final perfecto para tu comida"
              items={MENU_ITEMS.filter((i) => i.category === "desserts")}
              borderColor="border-pink-500"
              bgGradient="bg-gradient-to-br from-pink-50 to-pink-100"
              onItemClick={addToCart}
            />
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary
              cart={cart}
              onRemoveItem={removeFromCart}
              total={total}
            />
          </div>
        </div>
      </div>

      {/* Modal */}
      <CustomizationModal
        isOpen={isModalOpen}
        item={currentItem}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={addToCart}
      />
    </div>
  );
};

export default Menu;
