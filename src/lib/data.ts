import type { Property, Service, GroceryCategory, Product, Vehicle } from "./types";

// This seed data mirrors the shape of the future Flask/Postgres API
// (products, categories, properties, vehicles as separate resources
// with stable ids) so the admin panel and frontend can share the
// same contracts once the backend is connected.

export const PROPERTIES: Property[] = [
  { id: "villa-amanecer", name: "Villa Amanecer", location: "Nuevo Vallarta", locationEs: "Nuevo Vallarta", image: "/villa-concierge/assets/property-1.webp" },
  { id: "casa-marea", name: "Casa Marea", location: "Punta Mita", locationEs: "Punta Mita", image: "/villa-concierge/assets/property-2.webp" },
  { id: "villa-horizonte", name: "Villa Horizonte", location: "Punta Mita", locationEs: "Punta Mita", image: "/villa-concierge/assets/property-3.webp" },
  { id: "punta-serena", name: "Punta Serena", location: "Punta Mita", locationEs: "Punta Mita", image: "/villa-concierge/assets/property-4.webp" },
];

export const SERVICES: Service[] = [
  {
    id: "groceries",
    titleEn: "Grocery Shopping",
    titleEs: "Despensa",
    descriptionEn: "A stocked kitchen waiting for you the moment you walk through the door.",
    descriptionEs: "Una cocina lista y surtida desde el momento en que cruzas la puerta.",
    image: "/villa-concierge/assets/service-groceries.webp",
  },
  {
    id: "chef",
    titleEn: "Cooking Service",
    titleEs: "Servicio de Cocina",
    descriptionEn: "Private chefs and cooking experiences inside your villa.",
    descriptionEs: "Chefs privados y experiencias culinarias dentro de tu villa.",
    image: "/villa-concierge/assets/service-chef.webp",
  },
  {
    id: "massage",
    titleEn: "Massages & Relaxation",
    titleEs: "Masajes y Relajación",
    descriptionEn: "In-villa massages, spa rituals and quiet recovery.",
    descriptionEs: "Masajes en villa, rituales de spa y descanso profundo.",
    image: "/villa-concierge/assets/service-massage.webp",
  },
  {
    id: "sailing",
    titleEn: "Sailing Adventures",
    titleEs: "Navegación",
    descriptionEn: "Private yachts and catamarans across Banderas Bay.",
    descriptionEs: "Yates y catamaranes privados en Bahía de Banderas.",
    image: "/villa-concierge/assets/service-sailing.webp",
  },
  {
    id: "activities",
    titleEn: "Activities",
    titleEs: "Actividades",
    descriptionEn: "Curated tours, surf, golf and island excursions.",
    descriptionEs: "Tours seleccionados, surf, golf y excursiones a las islas.",
    image: "/villa-concierge/assets/service-activities.webp",
  },
  {
    id: "transportation",
    titleEn: "Transportation",
    titleEs: "Transporte",
    descriptionEn: "Private airport transfers and chauffeured travel.",
    descriptionEs: "Traslados privados al aeropuerto y viajes con chofer.",
    image: "/villa-concierge/assets/service-transport.webp",
  },
];

export const GROCERY_CATEGORIES: GroceryCategory[] = [
  { id: "produce", nameEn: "Fruits & Vegetables", nameEs: "Frutas y Verduras", image: "/villa-concierge/assets/cat-produce.webp" },
  { id: "dairy", nameEn: "Eggs & Dairy", nameEs: "Huevo y Lácteos", image: "/villa-concierge/assets/cat-dairy.webp" },
  { id: "charcuterie", nameEn: "Charcuterie", nameEs: "Charcutería", image: "/villa-concierge/assets/cat-charcuterie.webp" },
  { id: "protein", nameEn: "Protein", nameEs: "Proteína", image: "/villa-concierge/assets/cat-protein.webp" },
  { id: "bakery", nameEn: "Bakery", nameEs: "Panadería", image: "/villa-concierge/assets/cat-bakery.webp" },
  { id: "snacks", nameEn: "Snacks", nameEs: "Botanas", image: "/villa-concierge/assets/cat-snacks.webp" },
  { id: "drinks", nameEn: "Juices & Soft Drinks", nameEs: "Jugos y Refrescos", image: "/villa-concierge/assets/cat-drinks.webp" },
  { id: "spirits", nameEn: "Spirits & Distilled Beverages", nameEs: "Vinos y Destilados", image: "/villa-concierge/assets/cat-spirits.webp" },
];

export const PRODUCTS: Product[] = [
  // Fruits & Vegetables
  { id: "bananas", categoryId: "produce", name: "Bananas", unit: "1 bunch", priceMxn: 35, image: "/villa-concierge/assets/products/bananas.webp" },
  { id: "hass-avocados", categoryId: "produce", name: "Hass Avocados", unit: "4 pieces", priceMxn: 95, image: "/villa-concierge/assets/products/hass-avocados.webp" },
  { id: "roma-tomatoes", categoryId: "produce", name: "Roma Tomatoes", unit: "1 kg", priceMxn: 45, image: "/villa-concierge/assets/products/roma-tomatoes.webp" },
  { id: "gala-apples", categoryId: "produce", name: "Gala Apples", unit: "4 pieces", priceMxn: 70, image: "/villa-concierge/assets/products/gala-apples.webp" },
  { id: "valencia-oranges", categoryId: "produce", name: "Valencia Oranges", unit: "4 pieces", priceMxn: 50, image: "/villa-concierge/assets/products/valencia-oranges.webp" },
  { id: "watermelon", categoryId: "produce", name: "Watermelon", unit: "1 piece", priceMxn: 90, image: "/villa-concierge/assets/products/watermelon.webp" },
  // Eggs & Dairy
  { id: "free-range-eggs", categoryId: "dairy", name: "Free-Range Eggs", unit: "12 pieces", priceMxn: 78, image: "/villa-concierge/assets/products/free-range-eggs.webp" },
  { id: "whole-milk-lala", categoryId: "dairy", name: "Whole Milk Lala", unit: "1 L", priceMxn: 32, image: "/villa-concierge/assets/products/whole-milk-lala.webp" },
  { id: "salted-butter", categoryId: "dairy", name: "Salted Butter", unit: "225 g", priceMxn: 85, image: "/villa-concierge/assets/products/salted-butter.webp" },
  { id: "queso-oaxaca", categoryId: "dairy", name: "Queso Oaxaca", unit: "400 g", priceMxn: 110 },
  { id: "crema-acida", categoryId: "dairy", name: "Crema Ácida", unit: "450 ml", priceMxn: 62 },
  { id: "greek-yogurt", categoryId: "dairy", name: "Greek Yogurt", unit: "900 g", priceMxn: 98, image: "/villa-concierge/assets/products/greek-yogurt.webp" },
  // Charcuterie
  { id: "serrano-ham", categoryId: "charcuterie", name: "Serrano Ham", unit: "200 g", priceMxn: 240 },
  { id: "manchego-cheese", categoryId: "charcuterie", name: "Manchego Cheese", unit: "250 g", priceMxn: 195 },
  { id: "chorizo-espanol", categoryId: "charcuterie", name: "Chorizo Español", unit: "300 g", priceMxn: 165 },
  { id: "brie-cheese", categoryId: "charcuterie", name: "Brie Cheese", unit: "200 g", priceMxn: 180 },
  { id: "green-olives", categoryId: "charcuterie", name: "Green Olives", unit: "300 g", priceMxn: 75 },
  { id: "prosciutto-parma", categoryId: "charcuterie", name: "Prosciutto di Parma", unit: "150 g", priceMxn: 285 },
  // Protein
  { id: "marinated-arrachera", categoryId: "protein", name: "Marinated Arrachera", unit: "600 g", priceMxn: 230 },
  { id: "ribeye-steak", categoryId: "protein", name: "Ribeye Steak", unit: "500 g", priceMxn: 420 },
  { id: "chicken-breast", categoryId: "protein", name: "Chicken Breast", unit: "1 kg", priceMxn: 185 },
  { id: "jumbo-shrimp", categoryId: "protein", name: "Jumbo Shrimp", unit: "500 g", priceMxn: 380 },
  { id: "mahi-mahi-fillet", categoryId: "protein", name: "Fresh Mahi-Mahi Fillet", unit: "600 g", priceMxn: 340 },
  { id: "pork-al-pastor", categoryId: "protein", name: "Pork Al Pastor", unit: "700 g", priceMxn: 210 },
  // Bakery
  { id: "bolillo-bread", categoryId: "bakery", name: "Bolillo Bread", unit: "6 pieces", priceMxn: 36 },
  { id: "butter-croissants", categoryId: "bakery", name: "Butter Croissants", unit: "4 pieces", priceMxn: 88 },
  { id: "corn-tortillas", categoryId: "bakery", name: "Corn Tortillas", unit: "1 kg", priceMxn: 28, image: "/villa-concierge/assets/products/corn-tortillas.webp" },
  { id: "flour-tortillas", categoryId: "bakery", name: "Flour Tortillas", unit: "10 pieces", priceMxn: 42 },
  { id: "artisan-sourdough", categoryId: "bakery", name: "Artisan Sourdough", unit: "700 g", priceMxn: 115, image: "/villa-concierge/assets/products/artisan-sourdough.webp" },
  { id: "conchas", categoryId: "bakery", name: "Conchas", unit: "4 pieces", priceMxn: 48 },
  // Snacks
  { id: "totopos-chips", categoryId: "snacks", name: "Totopos Tortilla Chips", unit: "300 g", priceMxn: 58 },
  { id: "fresh-guacamole", categoryId: "snacks", name: "Fresh Guacamole", unit: "400 g", priceMxn: 135 },
  { id: "marcona-almonds", categoryId: "snacks", name: "Salted Marcona Almonds", unit: "200 g", priceMxn: 145 },
  { id: "salsa-macha", categoryId: "snacks", name: "Salsa Macha", unit: "250 ml", priceMxn: 110 },
  { id: "dark-chocolate-bar", categoryId: "snacks", name: "Dark Chocolate Bar", unit: "100 g", priceMxn: 72 },
  { id: "cacahuates-japoneses", categoryId: "snacks", name: "Cacahuates Japoneses", unit: "200 g", priceMxn: 34 },
  // Juices & Soft Drinks
  { id: "fresh-orange-juice", categoryId: "drinks", name: "Fresh Orange Juice", unit: "1 L", priceMxn: 85, image: "/villa-concierge/assets/products/fresh-orange-juice.webp" },
  { id: "topo-chico", categoryId: "drinks", name: "Topo Chico Mineral Water", unit: "6 × 355 ml", priceMxn: 96, image: "/villa-concierge/assets/products/topo-chico.webp" },
  { id: "coca-cola-vidrio", categoryId: "drinks", name: "Coca-Cola de Vidrio", unit: "6 × 355 ml", priceMxn: 105 },
  { id: "jamaica-agua-fresca", categoryId: "drinks", name: "Jamaica Agua Fresca", unit: "1 L", priceMxn: 65 },
  { id: "ciel-natural-water", categoryId: "drinks", name: "Ciel Natural Water", unit: "5 L", priceMxn: 45 },
  { id: "squirt-soda", categoryId: "drinks", name: "Squirt Grapefruit Soda", unit: "6 × 355 ml", priceMxn: 92 },
  // Spirits & Distilled Beverages
  { id: "bacardi-rum", categoryId: "spirits", name: "Bacardi Rum", unit: "Bottle 700 ml", priceMxn: 400 },
  { id: "don-julio-blanco", categoryId: "spirits", name: "Don Julio Blanco Tequila", unit: "Bottle 750 ml", priceMxn: 1150 },
  { id: "herradura-reposado", categoryId: "spirits", name: "Herradura Reposado", unit: "Bottle 700 ml", priceMxn: 720 },
  { id: "mezcal-amaras", categoryId: "spirits", name: "Mezcal Amarás Espadín", unit: "Bottle 700 ml", priceMxn: 680 },
  { id: "tanqueray-gin", categoryId: "spirits", name: "Tanqueray Gin", unit: "Bottle 700 ml", priceMxn: 620 },
  { id: "casa-madero-chardonnay", categoryId: "spirits", name: "Casa Madero Chardonnay", unit: "Bottle 750 ml", priceMxn: 390 },
];

export const VEHICLES: Vehicle[] = [
  { id: "suburban", name: "Suburban", capacityEn: "Up to 6 passengers + luggage", capacityEs: "Hasta 6 pasajeros + equipaje", priceMxn: 2400, image: "/villa-concierge/assets/vehicle-suburban.webp" },
  { id: "sprinter-12", name: "Sprinter 12", capacityEn: "Up to 12 passengers + luggage", capacityEs: "Hasta 12 pasajeros + equipaje", priceMxn: 4800, image: "/villa-concierge/assets/vehicle-sprinter-12.webp" },
  { id: "sprinter-16", name: "Sprinter 16", capacityEn: "Up to 16 passengers + luggage", capacityEs: "Hasta 16 pasajeros + equipaje", priceMxn: 5800, image: "/villa-concierge/assets/vehicle-sprinter-16.webp" },
];

// Hero slideshow: the opening beach shot, then a preview of the two most
// actionable services (groceries, transportation), then the rest.
export const HERO_IMAGES = [
  "/villa-concierge/assets/hero-1.webp",
  "/villa-concierge/assets/service-groceries.webp",
  "/villa-concierge/assets/service-transport.webp",
  "/villa-concierge/assets/service-chef.webp",
  "/villa-concierge/assets/service-massage.webp",
  "/villa-concierge/assets/service-sailing.webp",
  "/villa-concierge/assets/service-activities.webp",
];

export const CONCIERGE_NAME = "Eduardo";
export const CONCIERGE_WHATSAPP = "523221097649";
