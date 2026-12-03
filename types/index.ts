export type PropertyType = "all" | "house" | "apartment" | "villa" | "condo" | "townhouse";

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: Exclude<PropertyType, "all">;
  bedrooms: number;
  bathrooms: number;
  area_sqft: number;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  images: string[];
  is_featured: boolean;
  is_sold: boolean;
  created_at: string;
}