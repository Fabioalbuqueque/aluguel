import { Component, OnInit, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PropertyService } from '../services';
import { Property } from '../models';
import { Observable, switchMap } from 'rxjs';
import { ConfirmDialogComponent } from './confirm-dialog.component';
import { PropertyEditModalComponent } from './property-edit-modal.component';

@Component({
  selector: 'app-property-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ConfirmDialogComponent, PropertyEditModalComponent],
  template: `
    <div class="property-detail-container">
      <div *ngIf="property$ | async as property" class="detail-content">
        <div class="header">
          <div class="header-top">
            <a routerLink="/properties" class="btn-back">← Voltar</a>
            <div class="header-actions">
              <button
                class="btn-action btn-edit"
                (click)="editProperty(property)"
                title="Editar imóvel"
              >
                ✎ Editar
              </button>
              <button
                class="btn-action btn-delete"
                (click)="confirmDelete(property)"
                [disabled]="property.status === 'available'"
                [title]="property.status === 'available' ? 'Apenas imóveis indisponíveis podem ser deletados' : 'Deletar imóvel'"
              >
                🗑️ Deletar
              </button>
            </div>
          </div>
          <h1>{{ property.title }}</h1>
        </div>

        <div class="detail-grid">
          <div class="image-section">
            <img
              *ngIf="property.images && property.images.length"
              [src]="property.images[0]"
              [alt]="property.title"
            />
            <div *ngIf="!property.images || !property.images.length" class="no-image">
              Sem imagem disponível
            </div>
          </div>

          <div class="info-section">
            <div class="info-card">
              <h2>Informações do Imóvel</h2>
              <div class="info-item">
                <span class="label">Localização</span>
                <span class="value">
                  {{ property.address.street }}, {{ property.address.number }} -
                  {{ property.address.city }}, {{ property.address.state }}
                </span>
              </div>
              <div class="info-item">
                <span class="label">Quartos</span>
                <span class="value">{{ property.bedrooms }}</span>
              </div>
              <div class="info-item">
                <span class="label">Banheiros</span>
                <span class="value">{{ property.bathrooms }}</span>
              </div>
              <div class="info-item">
                <span class="label">Área</span>
                <span class="value">{{ property.area }} m²</span>
              </div>
              <div class="info-item">
                <span class="label">Aluguel Mensal</span>
                <span class="value price">R$ {{ property.rentalPrice | number: '1.0-0' }}</span>
              </div>
              <div class="info-item">
                <span class="label">Status</span>
                <span class="value" [class.status-available]="property.status === 'available'">
                  {{ getStatusLabel(property.status) }}
                </span>
              </div>
            </div>

            <div class="info-card">
              <h3>Comodidades</h3>
              <div class="amenities">
                <span *ngFor="let amenity of property.amenities" class="amenity-badge">
                  {{ amenity }}
                </span>
              </div>
            </div>

            <div class="action-buttons">
              <button class="btn-primary">Solicitar Visita</button>
              <button class="btn-secondary">Alugar</button>
            </div>
          </div>
        </div>

        <div class="description-section">
          <h2>Descrição</h2>
          <p>{{ property.description }}</p>
        </div>
      </div>
    </div>

    <!-- Dialog de confirmação -->
    <app-confirm-dialog
      #confirmRef
      (confirmed)="onConfirmDelete()"
    ></app-confirm-dialog>

    <!-- Modal de edição -->
    <app-property-edit-modal
      #editModalRef
      (close)="onEditModalClose()"
      (propertySaved)="onPropertySaved()"
    ></app-property-edit-modal>
  `,
  styles: [
    `
      .property-detail-container {
        padding: 20px;
        max-width: 1200px;
        margin: 0 auto;
      }

      .detail-content {
        background: white;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }

      .header {
        padding: 20px;
        border-bottom: 1px solid #eee;
      }

      .header-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 10px;
      }

      .btn-back {
        color: #007bff;
        text-decoration: none;
        font-size: 1rem;
        display: inline-block;
      }

      .btn-back:hover {
        text-decoration: underline;
      }

      .header-actions {
        display: flex;
        gap: 10px;
      }

      .btn-action {
        padding: 8px 16px;
        border: none;
        border-radius: 4px;
        font-size: 0.9rem;
        cursor: pointer;
        transition: all 0.2s;
        font-weight: 600;
      }

      .btn-edit {
        background-color: #ffc107;
        color: #333;
      }

      .btn-edit:hover {
        background-color: #e0a800;
      }

      .btn-delete {
        background-color: #dc3545;
        color: white;
      }

      .btn-delete:hover:not(:disabled) {
        background-color: #c82333;
      }

      .btn-delete:disabled {
        background-color: #ccc;
        cursor: not-allowed;
        opacity: 0.6;
      }

      .detail-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 30px;
        padding: 30px;
      }

      .image-section {
        border-radius: 8px;
        overflow: hidden;
      }

      .image-section img {
        width: 100%;
        height: auto;
      }

      .no-image {
        width: 100%;
        height: 400px;
        background-color: #f5f5f5;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #999;
        border-radius: 8px;
      }

      .info-section {
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      .info-card {
        border: 1px solid #eee;
        border-radius: 8px;
        padding: 20px;
      }

      .info-card h2,
      .info-card h3 {
        margin: 0 0 15px 0;
        color: #333;
      }

      .info-item {
        display: flex;
        justify-content: space-between;
        padding: 10px 0;
        border-bottom: 1px solid #f0f0f0;
      }

      .info-item:last-child {
        border-bottom: none;
      }

      .info-item .label {
        color: #666;
        font-weight: 500;
      }

      .info-item .value {
        color: #333;
        font-weight: 600;
      }

      .price {
        color: #28a745 !important;
        font-size: 1.2rem;
      }

      .status-available {
        background-color: #d4edda;
        color: #155724;
        padding: 4px 8px;
        border-radius: 4px;
      }

      .amenities {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }

      .amenity-badge {
        background-color: #e9ecef;
        color: #495057;
        padding: 6px 12px;
        border-radius: 20px;
        font-size: 0.9rem;
      }

      .action-buttons {
        display: flex;
        gap: 10px;
        margin-top: auto;
      }

      .btn-primary,
      .btn-secondary {
        flex: 1;
        padding: 12px 20px;
        border: none;
        border-radius: 4px;
        font-size: 1rem;
        cursor: pointer;
        transition: background-color 0.3s;
      }

      .btn-primary {
        background-color: #007bff;
        color: white;
      }

      .btn-primary:hover {
        background-color: #0056b3;
      }

      .btn-secondary {
        background-color: #28a745;
        color: white;
      }

      .btn-secondary:hover {
        background-color: #218838;
      }

      .description-section {
        padding: 30px;
        border-top: 1px solid #eee;
      }

      .description-section h2 {
        margin: 0 0 15px 0;
        color: #333;
      }

      .description-section p {
        color: #666;
        line-height: 1.6;
      }

      @media (max-width: 768px) {
        .detail-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class PropertyDetailComponent implements OnInit {
  property$: Observable<Property | undefined>;
  @ViewChild('confirmRef') confirmRef!: ConfirmDialogComponent;
  @ViewChild('editModalRef') editModalRef!: PropertyEditModalComponent;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private propertyService = inject(PropertyService);
  private propertyToDelete: Property | null = null;

  constructor() {
    this.property$ = new Observable();
  }

  ngOnInit(): void {
    this.property$ = this.route.params.pipe(
      switchMap((params: any) => {
        const id = params['id'];
        return this.propertyService.getPropertyById(id);
      }),
    );
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      available: 'Disponível',
      rented: 'Alugado',
      maintenance: 'Em Manutenção',
    };
    return labels[status] || status;
  }

  editProperty(property: Property): void {
    this.editModalRef.openModal(property);
  }

  confirmDelete(property: Property): void {
    if (property.status === 'available') {
      alert('Apenas imóveis indisponíveis (Alugado ou Em Manutenção) podem ser deletados.');
      return;
    }

    this.propertyToDelete = property;
    this.confirmRef.open({
      title: 'Deletar Imóvel',
      message: `Tem certeza que deseja deletar o imóvel "${property.title}"? Esta ação não pode ser desfeita.`,
      confirmText: 'Deletar',
      cancelText: 'Cancelar',
    });
  }

  onConfirmDelete(): void {
    if (!this.propertyToDelete) return;

    this.propertyService.deleteProperty(this.propertyToDelete.id).subscribe({
      next: (success) => {
        if (success) {
          alert('Imóvel deletado com sucesso!');
          this.router.navigate(['/properties']);
        }
      },
      error: (err) => {
        console.error('Erro ao deletar imóvel:', err);
        alert('Erro ao deletar imóvel.');
      },
    });
  }

  onEditModalClose(): void {
    console.log('Modal de edição fechada');
  }

  onPropertySaved(): void {
    console.log('Imóvel atualizado com sucesso!');
    // Recarregar os dados
    this.property$ = this.route.params.pipe(
      switchMap((params: any) => {
        const id = params['id'];
        return this.propertyService.getPropertyById(id);
      }),
    );
  }
}
