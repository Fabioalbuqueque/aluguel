export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  role: 'owner' | 'tenant' | 'admin';
  address?: string;
  profileImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserProfile extends User {
  properties?: string[]; // IDs das propriedades (se owner)
  rentedProperties?: string[]; // IDs das propriedades alugadas (se tenant)
  activeLeases?: string[]; // IDs dos contratos ativos
}
