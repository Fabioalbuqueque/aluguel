import { Component, OnInit, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PropertyService } from '../services';
import { Property, PropertyFilter } from '../models';
import { Observable } from 'rxjs';
import { PropertyModalComponent } from './property-modal.component';
import { PropertyFilterComponent } from './property-filter.component';

@Component({
  selector: 'app-property-list',
  standalone: true,
  imports: [CommonModule, RouterLink, PropertyModalComponent, PropertyFilterComponent],
  template: `
    <div class="property-list-container">
      <div class="header">
        <h1>Imóveis Disponíveis</h1>
        <button class="btn-create" (click)="modalRef.openModal()">+ Novo Imóvel</button>
      </div>

      <!-- Filtros -->
      <app-property-filter (filterApplied)="onFilterApplied($event)"></app-property-filter>

      <div class="properties-grid">
        <div *ngFor="let property of (properties$ | async)" class="property-card">
          <div class="property-image">
            <img
              *ngIf="property.images && property.images.length"
              [src]="property.images[0]"
              [alt]="property.title"
            />
            <div *ngIf="!property.images || !property.images.length" class="no-image">
              Sem imagem
            </div>
          </div>

          <div class="property-content">
            <h3>{{ property.title }}</h3>
            <p class="description">{{ property.description }}</p>

            <div class="property-details">
              <span class="detail">
                <strong>{{ property.bedrooms }}</strong> Quartos
              </span>
              <span class="detail">
                <strong>{{ property.bathrooms }}</strong> Banheiros
              </span>
              <span class="detail">
                <strong>{{ property.area }}</strong> m²
              </span>
            </div>

            <div class="property-footer">
              <div class="price">
                <span class="label">Aluguel Mensal</span>
                <span class="value">R$ {{ property.rentalPrice | number: '1.0-0' }}</span>
              </div>
              <a [routerLink]="['/properties', property.id]" class="btn-view">
                Ver Detalhes
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal de cadastro -->
      <app-property-modal
        #modalRef
        (close)="onModalClose()"
        (propertyCreated)="onPropertyCreated()"
      ></app-property-modal>
    </div>
  `,
  styles: [
    `
      .property-list-container {
        padding: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 30px;
      }

      .header h1 {
        font-size: 2rem;
        color: #333;
      }

      .btn-create {
        padding: 10px 20px;
        background-color: #007bff;
        color: white;
        text-decoration: none;
        border-radius: 5px;
        transition: background-color 0.3s;
      }

      .btn-create:hover {
        background-color: #0056b3;
      }

      .properties-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 20px;
      }

      .property-card {
        border: 1px solid #ddd;
        border-radius: 8px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        transition: box-shadow 0.3s;
      }

      .property-card:hover {
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      }

      .property-image {
        width: 100%;
        height: 200px;
        background-color: #f5f5f5;
        overflow: hidden;
      }

      .property-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .no-image {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        color: #999;
      }

      .property-content {
        padding: 15px;
      }

      .property-content h3 {
        margin: 0 0 8px 0;
        color: #333;
        font-size: 1.2rem;
      }

      .description {
        color: #666;
        font-size: 0.9rem;
        margin: 0 0 10px 0;
      }

      .property-details {
        display: flex;
        gap: 15px;
        margin-bottom: 15px;
        border-top: 1px solid #eee;
        padding-top: 10px;
      }

      .detail {
        font-size: 0.85rem;
        color: #666;
      }

      .detail strong {
        color: #333;
        display: block;
      }

      .property-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid #eee;
        padding-top: 10px;
      }

      .price {
        display: flex;
        flex-direction: column;
      }

      .price .label {
        font-size: 0.8rem;
        color: #999;
      }

      .price .value {
        font-size: 1.2rem;
        font-weight: bold;
        color: #007bff;
      }

      .btn-view {
        padding: 8px 16px;
        background-color: #28a745;
        color: white;
        text-decoration: none;
        border-radius: 4px;
        font-size: 0.9rem;
        transition: background-color 0.3s;
      }

      .btn-view:hover {
        background-color: #218838;
      }
    `,
  ],
})
export class PropertyListComponent implements OnInit {
  properties$: Observable<Property[]>;
  @ViewChild('modalRef') modalRef!: PropertyModalComponent;
  private propertyService = inject(PropertyService);

  constructor() {
    this.properties$ = new Observable();
  }

  ngOnInit(): void {
    this.properties$ = this.propertyService.getProperties();
  }

  onFilterApplied(filter: PropertyFilter): void {
    if (Object.keys(filter).length === 0) {
      // Se filter vazio, mostra todos
      this.properties$ = this.propertyService.getProperties();
    } else {
      // Aplica filtro
      this.properties$ = this.propertyService.filterProperties(filter);
    }
  }

  onModalClose(): void {
    console.log('Modal fechada');
  }

  onPropertyCreated(): void {
    // A propriedade já foi adicionada pelo serviço
    console.log('Imóvel criado com sucesso!');
  }
}
