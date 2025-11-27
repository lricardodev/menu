import React, { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MENU_ITEMS } from "./data";
import { BentoGrid } from "./components/BentoGrid";
import { BentoCard } from "./components/BentoCard";
import { SectionTitle } from "./components/SectionTitle";
import { ItemModal } from "./components/ItemModal";
import OrderSummary from "./components/OrderSummary";
import type { MenuItemData, CartItem } from "./types";

export const BentoMenu: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<MenuItemData | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("appetizers");
  const [cart, setCart] = useState<CartItem[]>([]);
  const { scrollY } = useScroll();

  // Parallax header effect
  const headerY = useTransform(scrollY, [0, 300], [0, -100]);
  const headerOpacity = useTransform(scrollY, [0, 300], [1, 0]);

  const categories = [
    { id: "appetizers", label: "Entradas" },
    { id: "pasta", label: "Pastas" },
    { id: "desserts", label: "Postres" },
  ];

  // Scroll Spy Logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = categories.map((cat) => document.getElementById(cat.id));
      const scrollPosition = window.scrollY + 200; // Offset

      sections.forEach((section) => {
        if (
          section &&
          section.offsetTop <= scrollPosition &&
          section.offsetTop + section.offsetHeight > scrollPosition
        ) {
          setActiveCategory(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCategory = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Sticky header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveCategory(id);
    }
  };

  const addToCart = (item: MenuItemData) => {
    const newItem: CartItem = {
      id: Date.now(),
      name: item.name,
      price: item.price,
      category: item.category,
      customizations: [], // Default empty customizations for quick add
    };
    setCart([...cart, newItem]);
    setSelectedItem(null); // Close modal if open
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const itemsByCategory = {
    appetizers: MENU_ITEMS.filter((i) => i.category === "appetizers"),
    pasta: MENU_ITEMS.filter((i) => i.category === "pasta"),
    desserts: MENU_ITEMS.filter((i) => i.category === "desserts"),
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#EDEDED] font-sans selection:bg-[#C5A059]/30 pb-20">
      {/* Hero Header */}
      <motion.header
        style={{ y: headerY, opacity: headerOpacity }}
        className="relative h-[40vh] flex flex-col items-center justify-center text-center px-4"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-[#0a0a0a]/80 to-[#0a0a0a]" />

        <div className="relative z-10">
          <h1 className="font-serif text-6xl md:text-8xl text-[#EDEDED] mb-4 tracking-tighter drop-shadow-2xl">
            Bella Cucina
          </h1>
          <p className="text-[#C5A059] text-sm md:text-base uppercase tracking-[0.4em] font-light">
            Experiencia Gastronómica
          </p>
        </div>
      </motion.header>

      {/* Sticky Navigation */}
      <div className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-[#EDEDED]/5 py-4 mb-8">
        <nav className="max-w-7xl mx-auto flex justify-center gap-2 md:gap-8 overflow-x-auto px-4 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => scrollToCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                activeCategory === cat.id
                  ? "bg-[#C5A059] text-[#0a0a0a] shadow-lg shadow-[#C5A059]/20"
                  : "text-[#EDEDED]/60 hover:text-[#C5A059] hover:bg-[#EDEDED]/5"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Menu Column (Takes 3/4 space on desktop) */}
          <div className="lg:col-span-3 space-y-20">
            {/* Appetizers Section */}
            <section id="appetizers" className="scroll-mt-32">
              <SectionTitle title="Antipasti" subtitle="Para comenzar" />
              <BentoGrid>
                {itemsByCategory.appetizers.map((item, idx) => (
                  <BentoCard
                    key={item.id}
                    item={item}
                    size={idx === 0 ? "large" : "normal"}
                    onAdd={addToCart}
                  />
                ))}
              </BentoGrid>
            </section>

            {/* Pasta Section */}
            <section id="pasta" className="scroll-mt-32">
              <SectionTitle title="Primi Piatti" subtitle="Nuestras Pastas" />
              <BentoGrid>
                {itemsByCategory.pasta.map((item, idx) => (
                  <BentoCard
                    key={item.id}
                    item={item}
                    size={idx === 1 ? "large" : "normal"}
                    onAdd={addToCart}
                  />
                ))}
              </BentoGrid>
            </section>

            {/* Desserts Section */}
            <section id="desserts" className="scroll-mt-32">
              <SectionTitle title="Dolci" subtitle="El final dulce" />
              <BentoGrid>
                {itemsByCategory.desserts.map((item, idx) => (
                  <BentoCard
                    key={item.id}
                    item={item}
                    size={idx === 2 ? "large" : "normal"}
                    onAdd={addToCart}
                  />
                ))}
              </BentoGrid>
            </section>
          </div>

          {/* Sidebar Column (Takes 1/4 space on desktop, sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <OrderSummary
                cart={cart}
                onRemoveItem={removeFromCart}
                total={total}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Item Details Modal */}
      <ItemModal
        item={selectedItem}
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
};
