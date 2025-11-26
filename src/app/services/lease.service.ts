import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Lease, Payment } from '../models';

@Injectable({
  providedIn: 'root',
})
export class LeaseService {
  private mockLeases: Lease[] = [
    {
      id: 'lease-1',
      propertyId: '1',
      tenantId: 'tenant-1',
      ownerId: 'owner-1',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2025-12-31'),
      monthlyRent: 2500,
      depositAmount: 7500,
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  private mockPayments: Payment[] = [
    {
      id: 'payment-1',
      leaseId: 'lease-1',
      tenantId: 'tenant-1',
      amount: 2500,
      dueDate: new Date('2024-11-05'),
      paymentDate: new Date('2024-11-03'),
      status: 'paid',
      paymentMethod: 'bank_transfer',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  private leasesSubject = new BehaviorSubject<Lease[]>(this.mockLeases);
  leases$ = this.leasesSubject.asObservable();

  private paymentsSubject = new BehaviorSubject<Payment[]>(this.mockPayments);
  payments$ = this.paymentsSubject.asObservable();

  getLeases(): Observable<Lease[]> {
    return this.leases$;
  }

  getLeaseById(id: string): Observable<Lease | undefined> {
    return new Observable((observer) => {
      const lease = this.mockLeases.find((l) => l.id === id);
      observer.next(lease);
      observer.complete();
    });
  }

  getLeasesByTenant(tenantId: string): Observable<Lease[]> {
    return new Observable((observer) => {
      const leases = this.mockLeases.filter((l) => l.tenantId === tenantId);
      observer.next(leases);
      observer.complete();
    });
  }

  getLeasesByOwner(ownerId: string): Observable<Lease[]> {
    return new Observable((observer) => {
      const leases = this.mockLeases.filter((l) => l.ownerId === ownerId);
      observer.next(leases);
      observer.complete();
    });
  }

  createLease(lease: Omit<Lease, 'id' | 'createdAt' | 'updatedAt'>): Observable<Lease> {
    return new Observable((observer) => {
      const newLease: Lease = {
        ...lease,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.mockLeases.push(newLease);
      this.leasesSubject.next([...this.mockLeases]);
      observer.next(newLease);
      observer.complete();
    });
  }

  getPayments(): Observable<Payment[]> {
    return this.payments$;
  }

  getPaymentsByLease(leaseId: string): Observable<Payment[]> {
    return new Observable((observer) => {
      const payments = this.mockPayments.filter((p) => p.leaseId === leaseId);
      observer.next(payments);
      observer.complete();
    });
  }

  createPayment(payment: Omit<Payment, 'id' | 'createdAt' | 'updatedAt'>): Observable<Payment> {
    return new Observable((observer) => {
      const newPayment: Payment = {
        ...payment,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.mockPayments.push(newPayment);
      this.paymentsSubject.next([...this.mockPayments]);
      observer.next(newPayment);
      observer.complete();
    });
  }

  updatePayment(id: string, updates: Partial<Payment>): Observable<Payment | null> {
    return new Observable((observer) => {
      const index = this.mockPayments.findIndex((p) => p.id === id);
      if (index !== -1) {
        this.mockPayments[index] = {
          ...this.mockPayments[index],
          ...updates,
          updatedAt: new Date(),
        };
        this.paymentsSubject.next([...this.mockPayments]);
        observer.next(this.mockPayments[index]);
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  }
}
