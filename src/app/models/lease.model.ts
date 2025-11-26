export interface Lease {
  id: string;
  propertyId: string;
  tenantId: string;
  ownerId: string;
  startDate: Date;
  endDate: Date;
  monthlyRent: number;
  depositAmount: number;
  status: 'active' | 'expired' | 'terminated' | 'pending';
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  leaseId: string;
  tenantId: string;
  amount: number;
  dueDate: Date;
  paymentDate?: Date;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  paymentMethod?: 'credit_card' | 'debit' | 'bank_transfer' | 'pix';
  createdAt: Date;
  updatedAt: Date;
}
