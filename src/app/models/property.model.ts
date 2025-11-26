export interface Address {
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  zipCode: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  address: Address;
  bedrooms: number;
  bathrooms: number;
  area: number; // em m²
  rentalPrice: number; // preço mensal
  amenities: string[]; // piscina, churrasqueira, etc
  images: string[]; // URLs das imagens
  status: 'available' | 'rented' | 'maintenance';
  owner: string; // ID do proprietário
  createdAt: Date;
  updatedAt: Date;
}

export interface PropertyFilter {
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  city?: string;
  status?: 'available' | 'rented' | 'maintenance';
  amenities?: string[];
}
