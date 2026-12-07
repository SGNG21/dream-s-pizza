/**
 * Carte de démonstration.
 * Les recettes s'inspirent des catégories réellement citées (Originals, Smoke Lovers, French Touch…)
 * mais les noms exacts, compositions et prix sont des DONNÉES DE DÉMO à remplacer par la carte du moteur de commande.
 */

export type Category = "signatures" | "classiques" | "menus" | "boissons" | "desserts";

export type Product = {
  id: string;
  name: string;
  category: Category;
  description: string;
  ingredients: string[];
  base?: "tomate" | "crème" | "barbecue" | "tikka" | "truffe";
  price: number; // prix taille M (ou prix unique)
  image: string; // image détourée (fond transparent)
  badges?: ("Best-seller" | "Nouveau" | "Épicé" | "Végétarien" | "Signature")[];
  customizable?: boolean;
};

const P = (name: string) => `/assets/products/${name}.webp`;

export const SIZES = [
  { id: "m", label: "Medium", detail: "29 cm · 1 pers.", delta: 0 },
  { id: "l", label: "Large", detail: "33 cm · 2 pers.", delta: 3 },
  { id: "xl", label: "XL", detail: "40 cm · 3-4 pers.", delta: 7 },
] as const;

export const BASES = ["tomate", "crème", "barbecue"] as const;

export const CRUSTS = [
  { id: "classique", label: "Pâte classique", delta: 0 },
  { id: "fine", label: "Pâte fine", delta: 0 },
  { id: "cheesy", label: "Bords fourrés fromage", delta: 2.5 },
] as const;

/** Personnalisation sans supplément (point fort relevé dans les avis clients), sauf la burrata. */
export const EXTRAS = [
  { id: "mozza", label: "Mozzarella", price: 0 },
  { id: "burrata", label: "Burrata", price: 3 },
  { id: "chevre", label: "Chèvre", price: 0 },
  { id: "jambon", label: "Jambon", price: 0 },
  { id: "pepperoni", label: "Pepperoni", price: 0 },
  { id: "poulet", label: "Poulet rôti", price: 0 },
  { id: "champignons", label: "Champignons", price: 0 },
  { id: "oignons", label: "Oignons rouges", price: 0 },
  { id: "olives", label: "Olives noires", price: 0 },
  { id: "piment", label: "Piment frais", price: 0 },
  { id: "miel", label: "Filet de miel", price: 0 },
  { id: "oeuf", label: "Œuf", price: 0 },
];

export const PRODUCTS: Product[] = [
  // ——— Signatures
  { id: "dreams", name: "La Dream's", category: "signatures", base: "crème", price: 13.9, image: P("pizza-dreams"), badges: ["Signature", "Best-seller"], customizable: true,
    description: "Crème fraîche, poulet rôti, oignons confits, mozzarella, filet de miel et thym.",
    ingredients: ["Crème fraîche", "Mozzarella", "Poulet rôti", "Oignons confits", "Miel", "Thym"] },
  { id: "smoke", name: "Smoke Lover", category: "signatures", base: "barbecue", price: 13.5, image: P("pizza-bbq"), badges: ["Best-seller"], customizable: true,
    description: "Sauce barbecue fumée, bœuf haché, cheddar, mozzarella, oignons rouges.",
    ingredients: ["Sauce barbecue", "Mozzarella", "Cheddar", "Bœuf haché", "Oignons rouges"] },
  { id: "burger", name: "Pizza Burger", category: "signatures", base: "tomate", price: 13.9, image: P("pizza-burger"), customizable: true,
    description: "Sauce burger, bœuf, cheddar fondu, cornichons, oignons, sésame sur les bords.",
    ingredients: ["Sauce burger", "Mozzarella", "Cheddar", "Bœuf haché", "Cornichons", "Oignons"] },
  { id: "tikka", name: "Poulet Tikka", category: "signatures", base: "tikka", price: 13.5, image: P("pizza-tikka"), badges: ["Épicé"], customizable: true,
    description: "Sauce tikka masala, poulet mariné, oignons rouges, coriandre fraîche.",
    ingredients: ["Sauce tikka", "Mozzarella", "Poulet mariné", "Oignons rouges", "Coriandre"] },
  { id: "truffe", name: "French Touch Truffe", category: "signatures", base: "truffe", price: 16.9, image: P("pizza-truffe"), badges: ["Nouveau"], customizable: true,
    description: "Crème de truffe, champignons, mozzarella, burrata entière, copeaux de truffe noire.",
    ingredients: ["Crème de truffe", "Mozzarella", "Champignons", "Burrata", "Truffe noire"] },
  { id: "chevre", name: "Chèvre Miel", category: "signatures", base: "crème", price: 12.9, image: P("pizza-chevre-miel"), badges: ["Végétarien"], customizable: true,
    description: "Crème, chèvre, miel de fleurs, noix, roquette fraîche.",
    ingredients: ["Crème fraîche", "Mozzarella", "Chèvre", "Miel", "Noix", "Roquette"] },
  // ——— Classiques
  { id: "margherita", name: "Margherita", category: "classiques", base: "tomate", price: 9.9, image: P("pizza-margherita"), badges: ["Végétarien"], customizable: true,
    description: "Tomate San Marzano, fior di latte, basilic frais, huile d'olive.",
    ingredients: ["Sauce tomate", "Mozzarella", "Basilic", "Huile d'olive"] },
  { id: "pepperoni", name: "Pepperoni", category: "classiques", base: "tomate", price: 11.9, image: P("pizza-top"), badges: ["Best-seller", "Épicé"], customizable: true,
    description: "Tomate, mozzarella, pepperoni croustillant, basilic.",
    ingredients: ["Sauce tomate", "Mozzarella", "Pepperoni", "Basilic"] },
  { id: "reine", name: "Queen", category: "classiques", base: "tomate", price: 11.5, image: P("pizza-reine"), customizable: true,
    description: "Tomate, mozzarella, jambon cuit, champignons de Paris.",
    ingredients: ["Sauce tomate", "Mozzarella", "Jambon", "Champignons"] },
  { id: "4fromages", name: "4 Fromages", category: "classiques", base: "crème", price: 12.5, image: P("pizza-4fromages"), badges: ["Végétarien"], customizable: true,
    description: "Crème, mozzarella, gorgonzola, chèvre, parmesan.",
    ingredients: ["Crème fraîche", "Mozzarella", "Gorgonzola", "Chèvre", "Parmesan"] },
  { id: "orientale", name: "Orientale", category: "classiques", base: "tomate", price: 12.5, image: P("pizza-orientale"), badges: ["Épicé"], customizable: true,
    description: "Tomate, mozzarella, merguez, poivrons, oignons, olives.",
    ingredients: ["Sauce tomate", "Mozzarella", "Merguez", "Poivrons", "Oignons", "Olives"] },
  { id: "vege", name: "Végétarienne", category: "classiques", base: "tomate", price: 11.5, image: P("pizza-vege"), badges: ["Végétarien"], customizable: true,
    description: "Tomate, mozzarella, courgettes et aubergines grillées, poivrons, tomates cerises.",
    ingredients: ["Sauce tomate", "Mozzarella", "Courgette", "Aubergine", "Poivrons", "Tomates cerises"] },
  // ——— Menus
  { id: "menu-solo", name: "Menu Solo", category: "menus", price: 14.9, image: P("pizza-margherita"), badges: ["Best-seller"],
    description: "1 pizza Medium au choix + 1 boisson 33 cl + 1 dessert.", ingredients: [] },
  { id: "menu-duo", name: "Menu Duo", category: "menus", price: 27.9, image: P("pizza-top"),
    description: "2 pizzas Large au choix + 2 boissons 33 cl.", ingredients: [] },
  { id: "menu-family", name: "Menu Family", category: "menus", price: 44.9, image: P("pizza-bbq"), badges: ["Signature"],
    description: "3 pizzas Large + 1 bouteille 1,5 L + 2 desserts à partager.", ingredients: [] },
  // ——— Boissons
  { id: "cola", name: "Cola 33 cl", category: "boissons", price: 2.5, image: P("drink-cola"), description: "Bien frais.", ingredients: [] },
  { id: "limonade", name: "Limonade artisanale", category: "boissons", price: 3.5, image: P("drink-lemonade"), badges: ["Nouveau"], description: "Citron pressé, menthe, fines bulles.", ingredients: [] },
  { id: "icetea", name: "Thé glacé pêche", category: "boissons", price: 3, image: P("drink-icetea"), description: "Infusé maison, peu sucré.", ingredients: [] },
  { id: "eau", name: "Eau pétillante 50 cl", category: "boissons", price: 2, image: P("drink-water"), description: "Minérale, fines bulles.", ingredients: [] },
  // ——— Desserts
  { id: "tiramisu", name: "Tiramisu maison", category: "desserts", price: 4.5, image: P("dessert-tiramisu"), badges: ["Best-seller"], description: "Mascarpone, café, cacao amer.", ingredients: [] },
  { id: "cookie", name: "Cookie géant", category: "desserts", price: 3.5, image: P("dessert-cookie"), description: "Cœur fondant, pépites de chocolat noir.", ingredients: [] },
  { id: "fondant", name: "Fondant coulant", category: "desserts", price: 4.9, image: P("dessert-fondant"), description: "Chocolat noir 70 %, cœur coulant.", ingredients: [] },
];

export const CATEGORY_LABELS: Record<Category, string> = {
  signatures: "Pizzas signatures",
  classiques: "Pizzas classiques",
  menus: "Menus",
  boissons: "Boissons",
  desserts: "Desserts",
};

export const euro = (n: number) =>
  n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);
