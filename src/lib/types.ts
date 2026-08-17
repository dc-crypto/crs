export type Locale = "en" | "es";

export interface Property {
  id: string;
  name: string;
  location: string;
  locationEs: string;
  image: string;
}

export interface Service {
  id: string;
  titleEn: string;
  titleEs: string;
  descriptionEn: string;
  descriptionEs: string;
  image: string;
}

export interface GroceryCategory {
  id: string;
  nameEn: string;
  nameEs: string;
  image: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  unit: string;
  priceMxn: number;
  image?: string;
}

export interface Vehicle {
  id: string;
  name: string;
  capacityEn: string;
  capacityEs: string;
  priceMxn: number;
  image: string;
}

export interface CartLine {
  productId: string;
  qty: number;
}
