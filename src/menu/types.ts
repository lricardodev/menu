export interface MenuItemData {
    id: string;
    name: string;
    price: number;
    description: string;
    category: "appetizers" | "pasta" | "desserts";
    tags: { text: string; colorClass: string; bgClass: string }[];
    image?: string;
}

export interface CartItem {
    id: number;
    name: string;
    price: number;
    category: string;
    customizations: string[];
}

export interface CustomizationOptions {
    protein: string;
    spice: string;
    preferences: string[];
}
