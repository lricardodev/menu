import type { MenuItemData } from "./types";

export const MENU_ITEMS: MenuItemData[] = [
    // Entradas
    {
        id: "bruschetta",
        name: "Bruschetta Tricolore",
        price: 10,
        description: "Pan tostado con tomate fresco, mozzarella y albahaca",
        category: "appetizers",
        image: "antipasti.jpg",
        tags: [
            {
                text: "Vegetariano",
                colorClass: "text-emerald-700",
                bgClass: "bg-emerald-500",
            },
        ],
    },
    {
        id: "antipasto",
        name: "Antipasto della Casa",
        price: 12,
        description: "Selección de embutidos, quesos y aceitunas marinadas",
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Especialidad",
                colorClass: "text-emerald-700",
                bgClass: "bg-emerald-500",
            },
        ],
    },
    {
        id: "arancini",
        name: "Arancini Siciliani",
        price: 9,
        description: "Bolitas de arroz rellenas de mozzarella, empanizadas",
        category: "appetizers",
        image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Vegetariano",
                colorClass: "text-emerald-700",
                bgClass: "bg-emerald-500",
            },
        ],
    },
    {
        id: "carpaccio",
        name: "Carpaccio di Manzo",
        price: 11,
        description: "Finas láminas de res con rúcula, parmesano y limón",
        category: "appetizers",
        image: "carpaccio.jpg",
        tags: [
            {
                text: "Sin gluten",
                colorClass: "text-emerald-700",
                bgClass: "bg-emerald-500",
            },
        ],
    },
    // Pastas
    {
        id: "carbonara",
        name: "Spaghetti Carbonara",
        price: 16,
        description: "Pasta con pancetta, huevo, parmesano y pimienta negra",
        category: "pasta",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Clásico romano",
                colorClass: "text-amber-700",
                bgClass: "bg-amber-500",
            },
        ],
    },
    {
        id: "arrabbiata",
        name: "Penne Arrabbiata",
        price: 14,
        description: "Salsa de tomate picante con ajo y chile",
        category: "pasta",
        image: "https://images.unsplash.com/photo-1608219992759-8d74ed8d76eb?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Picante • Vegano",
                colorClass: "text-amber-700",
                bgClass: "bg-amber-500",
            },
        ],
    },
    {
        id: "alfredo",
        name: "Fettuccine Alfredo",
        price: 15,
        description: "Cremosa salsa de mantequilla y parmesano",
        category: "pasta",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Vegetariano",
                colorClass: "text-amber-700",
                bgClass: "bg-amber-500",
            },
        ],
    },
    {
        id: "vongole",
        name: "Linguine alle Vongole",
        price: 18,
        description: "Con almejas frescas, ajo, perejil y vino blanco",
        category: "pasta",
        image: "https://images.unsplash.com/photo-1626844131082-256783844137?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Mariscos",
                colorClass: "text-amber-700",
                bgClass: "bg-amber-500",
            },
        ],
    },
    // Postres
    {
        id: "tiramisu",
        name: "Tiramisu della Casa",
        price: 8,
        description: "Clásico postre con mascarpone, café y cacao",
        category: "desserts",
        image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Especialidad",
                colorClass: "text-pink-700",
                bgClass: "bg-pink-500",
            },
        ],
    },
    {
        id: "pannacotta",
        name: "Panna Cotta ai Frutti",
        price: 7,
        description: "Cremoso postre con coulis de frutos rojos",
        category: "desserts",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Sin gluten",
                colorClass: "text-pink-700",
                bgClass: "bg-pink-500",
            },
        ],
    },
    {
        id: "cannoli",
        name: "Cannoli Siciliani",
        price: 9,
        description: "Crujientes tubos rellenos de ricotta y pistachos",
        category: "desserts",
        image: "image.jpg",
        tags: [
            {
                text: "Tradicional",
                colorClass: "text-pink-700",
                bgClass: "bg-pink-500",
            },
        ],
    },
    {
        id: "gelato",
        name: "Gelato Artigianale",
        price: 6,
        description: "Tres bolas de gelato artesanal (vainilla, chocolate, fresa)",
        category: "desserts",
        image: "https://images.unsplash.com/photo-1560008581-09826d1de69e?auto=format&fit=crop&w=800&q=80",
        tags: [
            {
                text: "Hecho en casa",
                colorClass: "text-pink-700",
                bgClass: "bg-pink-500",
            },
        ],
    },
];
