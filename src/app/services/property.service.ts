import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Property, PropertyFilter } from '../models';

@Injectable({
  providedIn: 'root',
})
export class PropertyService {
  private mockProperties: Property[] = [
    {
      id: '1',
      title: 'Apartamento no Centro',
      description: 'Lindo apartamento bem localizado',
      address: {
        street: 'Rua A',
        number: '123',
        neighborhood: 'Centro',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01310-100',
      },
      bedrooms: 2,
      bathrooms: 1,
      area: 65,
      rentalPrice: 2500,
      amenities: ['Elevador', 'Portaria 24h', 'Estacionamento'],
      images: [],
      status: 'available',
      owner: 'owner-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      title: 'Casa no Bairro Jardins',
      description: 'Casa aconchegante com jardim',
      address: {
        street: 'Avenida B',
        number: '456',
        neighborhood: 'Jardins',
        city: 'São Paulo',
        state: 'SP',
        zipCode: '01426-000',
      },
      bedrooms: 3,
      bathrooms: 2,
      area: 150,
      rentalPrice: 5000,
      amenities: ['Jardim', 'Churrasqueira', 'Piscina'],
      images: [],
      status: 'rented',
      owner: 'owner-2',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  private propertiesSubject = new BehaviorSubject<Property[]>(this.mockProperties);
  properties$ = this.propertiesSubject.asObservable();

  getProperties(): Observable<Property[]> {
    return this.properties$;
  }

  getPropertyById(id: string): Observable<Property | undefined> {
    return new Observable((observer) => {
      const property = this.mockProperties.find((p) => p.id === id);
      observer.next(property);
      observer.complete();
    });
  }

  filterProperties(filter: PropertyFilter): Observable<Property[]> {
    return new Observable((observer) => {
      const filtered = this.mockProperties.filter((p) => {
        if (filter.minPrice && p.rentalPrice < filter.minPrice) return false;
        if (filter.maxPrice && p.rentalPrice > filter.maxPrice) return false;
        if (filter.bedrooms && p.bedrooms !== filter.bedrooms) return false;
        if (filter.city && p.address.city !== filter.city) return false;
        if (filter.status && p.status !== filter.status) return false;
        return true;
      });
      observer.next(filtered);
      observer.complete();
    });
  }

  createProperty(property: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>): Observable<Property> {
    return new Observable((observer) => {
      const newProperty: Property = {
        ...property,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.mockProperties.push(newProperty);
      this.propertiesSubject.next([...this.mockProperties]);
      observer.next(newProperty);
      observer.complete();
    });
  }

  updateProperty(id: string, updates: Partial<Property>): Observable<Property | null> {
    return new Observable((observer) => {
      const index = this.mockProperties.findIndex((p) => p.id === id);
      if (index !== -1) {
        this.mockProperties[index] = {
          ...this.mockProperties[index],
          ...updates,
          updatedAt: new Date(),
        };
        this.propertiesSubject.next([...this.mockProperties]);
        observer.next(this.mockProperties[index]);
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  }

  deleteProperty(id: string): Observable<boolean> {
    return new Observable((observer) => {
      const index = this.mockProperties.findIndex((p) => p.id === id);
      if (index !== -1) {
        this.mockProperties.splice(index, 1);
        this.propertiesSubject.next([...this.mockProperties]);
        observer.next(true);
      } else {
        observer.next(false);
      }
      observer.complete();
    });
  }
}
