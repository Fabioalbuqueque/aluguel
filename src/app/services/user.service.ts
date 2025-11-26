import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, UserProfile } from '../models';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private mockUsers: User[] = [
    {
      id: 'owner-1',
      name: 'João Silva',
      email: 'joao@example.com',
      phone: '11999999999',
      cpf: '12345678900',
      role: 'owner',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 'tenant-1',
      name: 'Maria Santos',
      email: 'maria@example.com',
      phone: '11988888888',
      cpf: '98765432100',
      role: 'tenant',
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  private usersSubject = new BehaviorSubject<User[]>(this.mockUsers);
  users$ = this.usersSubject.asObservable();

  private currentUserSubject = new BehaviorSubject<User | null>(this.mockUsers[0]);
  currentUser$ = this.currentUserSubject.asObservable();

  getUsers(): Observable<User[]> {
    return this.users$;
  }

  getUserById(id: string): Observable<User | undefined> {
    return new Observable((observer) => {
      const user = this.mockUsers.find((u) => u.id === id);
      observer.next(user);
      observer.complete();
    });
  }

  getCurrentUser(): Observable<User | null> {
    return this.currentUser$;
  }

  createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Observable<User> {
    return new Observable((observer) => {
      const newUser: User = {
        ...user,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.mockUsers.push(newUser);
      this.usersSubject.next([...this.mockUsers]);
      observer.next(newUser);
      observer.complete();
    });
  }

  updateUser(id: string, updates: Partial<User>): Observable<User | null> {
    return new Observable((observer) => {
      const index = this.mockUsers.findIndex((u) => u.id === id);
      if (index !== -1) {
        this.mockUsers[index] = {
          ...this.mockUsers[index],
          ...updates,
          updatedAt: new Date(),
        };
        this.usersSubject.next([...this.mockUsers]);
        observer.next(this.mockUsers[index]);
      } else {
        observer.next(null);
      }
      observer.complete();
    });
  }

  setCurrentUser(user: User | null): void {
    this.currentUserSubject.next(user);
  }
}
