import { Component, EventEmitter, OnInit, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PropertyService } from '../services';
import { Property } from '../models';
import { ImageUploadComponent } from './image-upload.component';

@Component({
  selector: 'app-property-edit-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ImageUploadComponent],
  template: `
    <div *ngIf="isOpen" class="modal-overlay" (click)="closeModal()">
      <div class="modal-container" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <h2>Editar Imóvel</h2>
          <button class="btn-close" (click)="closeModal()">×</button>
        </div>

        <form [formGroup]="propertyForm" (ngSubmit)="onSubmit()" class="modal-body">
          <!-- Informações Básicas -->
          <div class="form-section">
            <h3>Informações Básicas</h3>

            <div class="form-row">
              <div class="form-group">
                <label for="title">Título do Imóvel *</label>
                <input
                  id="title"
                  type="text"
                  formControlName="title"
                  placeholder="Ex: Apartamento no Centro"
                  [class.error]="isFieldInvalid('title')"
                />
                <span *ngIf="isFieldInvalid('title')" class="error-message">
                  Título é obrigatório
                </span>
              </div>

              <div class="form-group">
                <label for="description">Descrição *</label>
                <textarea
                  id="description"
                  formControlName="description"
                  placeholder="Descreva o imóvel..."
                  rows="3"
                  [class.error]="isFieldInvalid('description')"
                ></textarea>
                <span *ngIf="isFieldInvalid('description')" class="error-message">
                  Descrição é obrigatória
                </span>
              </div>
            </div>
          </div>

          <!-- Endereço -->
          <div class="form-section">
            <h3>Endereço</h3>

            <div class="form-row">
              <div class="form-group">
                <label for="street">Rua *</label>
                <input
                  id="street"
                  type="text"
                  formControlName="street"
                  placeholder="Nome da rua"
                  [class.error]="isFieldInvalid('street')"
                />
                <span *ngIf="isFieldInvalid('street')" class="error-message">
                  Rua é obrigatória
                </span>
              </div>

              <div class="form-group" style="flex: 0 0 100px">
                <label for="number">Número *</label>
                <input
                  id="number"
                  type="text"
                  formControlName="number"
                  placeholder="Nº"
                  [class.error]="isFieldInvalid('number')"
                />
                <span *ngIf="isFieldInvalid('number')" class="error-message">
                  Número é obrigatório
                </span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="neighborhood">Bairro *</label>
                <input
                  id="neighborhood"
                  type="text"
                  formControlName="neighborhood"
                  placeholder="Bairro"
                  [class.error]="isFieldInvalid('neighborhood')"
                />
                <span *ngIf="isFieldInvalid('neighborhood')" class="error-message">
                  Bairro é obrigatório
                </span>
              </div>

              <div class="form-group">
                <label for="city">Cidade *</label>
                <input
                  id="city"
                  type="text"
                  formControlName="city"
                  placeholder="Cidade"
                  [class.error]="isFieldInvalid('city')"
                />
                <span *ngIf="isFieldInvalid('city')" class="error-message">
                  Cidade é obrigatória
                </span>
              </div>

              <div class="form-group" style="flex: 0 0 80px">
                <label for="state">UF *</label>
                <input
                  id="state"
                  type="text"
                  formControlName="state"
                  placeholder="SP"
                  maxlength="2"
                  [class.error]="isFieldInvalid('state')"
                />
                <span *ngIf="isFieldInvalid('state')" class="error-message">
                  UF é obrigatório
                </span>
              </div>

              <div class="form-group" style="flex: 0 0 120px">
                <label for="zipCode">CEP *</label>
                <input
                  id="zipCode"
                  type="text"
                  formControlName="zipCode"
                  placeholder="00000-000"
                  [class.error]="isFieldInvalid('zipCode')"
                />
                <span *ngIf="isFieldInvalid('zipCode')" class="error-message">
                  CEP é obrigatório
                </span>
              </div>
            </div>
          </div>

          <!-- Características -->
          <div class="form-section">
            <h3>Características do Imóvel</h3>

            <div class="form-row">
              <div class="form-group" style="flex: 0 0 100px">
                <label for="bedrooms">Quartos *</label>
                <input
                  id="bedrooms"
                  type="number"
                  formControlName="bedrooms"
                  min="0"
                  [class.error]="isFieldInvalid('bedrooms')"
                />
                <span *ngIf="isFieldInvalid('bedrooms')" class="error-message">
                  Obrigatório
                </span>
              </div>

              <div class="form-group" style="flex: 0 0 100px">
                <label for="bathrooms">Banheiros *</label>
                <input
                  id="bathrooms"
                  type="number"
                  formControlName="bathrooms"
                  min="0"
                  [class.error]="isFieldInvalid('bathrooms')"
                />
                <span *ngIf="isFieldInvalid('bathrooms')" class="error-message">
                  Obrigatório
                </span>
              </div>

              <div class="form-group" style="flex: 0 0 120px">
                <label for="area">Área (m²) *</label>
                <input
                  id="area"
                  type="number"
                  formControlName="area"
                  min="0"
                  [class.error]="isFieldInvalid('area')"
                />
                <span *ngIf="isFieldInvalid('area')" class="error-message">
                  Obrigatório
                </span>
              </div>

              <div class="form-group">
                <label for="rentalPrice">Aluguel Mensal (R$) *</label>
                <input
                  id="rentalPrice"
                  type="number"
                  formControlName="rentalPrice"
                  min="0"
                  step="0.01"
                  [class.error]="isFieldInvalid('rentalPrice')"
                />
                <span *ngIf="isFieldInvalid('rentalPrice')" class="error-message">
                  Preço é obrigatório
                </span>
              </div>
            </div>
          </div>

          <!-- Comodidades -->
          <div class="form-section">
            <h3>Comodidades</h3>
            <p class="help-text">Selecione as comodidades disponíveis:</p>

            <div class="amenities-grid">
              <div *ngFor="let amenity of availableAmenities" class="checkbox-group">
                <input
                  [id]="'amenity-' + amenity"
                  type="checkbox"
                  [value]="amenity"
                  (change)="toggleAmenity($event)"
                  [checked]="propertyForm.get('amenities')?.value?.includes(amenity)"
                />
                <label [for]="'amenity-' + amenity">{{ amenity }}</label>
              </div>
            </div>
          </div>

          <!-- Status -->
          <div class="form-section">
            <h3>Status</h3>

            <div class="form-group">
              <label for="status">Status do Imóvel *</label>
              <select formControlName="status" [class.error]="isFieldInvalid('status')">
                <option value="">Selecione o status</option>
                <option value="available">Disponível</option>
                <option value="rented">Alugado</option>
                <option value="maintenance">Em Manutenção</option>
              </select>
              <span *ngIf="isFieldInvalid('status')" class="error-message">
                Status é obrigatório
              </span>
            </div>
          </div>

          <!-- Upload de Imagens -->
          <div class="form-section">
            <app-image-upload
              label="Adicionar/Atualizar Imagens"
              (imagesSelected)="onImagesSelected($event)"
            ></app-image-upload>
          </div>

          <!-- Botões -->
          <div class="modal-footer">
            <button type="button" class="btn-cancel" (click)="closeModal()">
              Cancelar
            </button>
            <button
              type="submit"
              class="btn-submit"
              [disabled]="propertyForm.invalid || isSubmitting"
            >
              {{ isSubmitting ? 'Salvando...' : 'Salvar Alterações' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [
    `
      .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.2s ease-in-out;
      }

      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      .modal-container {
        background: white;
        border-radius: 8px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        max-width: 700px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        animation: slideUp 0.3s ease-out;
      }

      @keyframes slideUp {
        from {
          transform: translateY(20px);
          opacity: 0;
        }
        to {
          transform: translateY(0);
          opacity: 1;
        }
      }

      .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px;
        border-bottom: 1px solid #eee;
        background-color: #f9f9f9;
      }

      .modal-header h2 {
        margin: 0;
        color: #333;
        font-size: 1.5rem;
      }

      .btn-close {
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #999;
        transition: color 0.2s;
        padding: 0;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .btn-close:hover {
        color: #333;
      }

      .modal-body {
        padding: 20px;
      }

      .form-section {
        margin-bottom: 25px;
      }

      .form-section h3 {
        margin: 0 0 15px 0;
        color: #333;
        font-size: 1.1rem;
        border-bottom: 2px solid #ffc107;
        padding-bottom: 8px;
      }

      .form-row {
        display: flex;
        gap: 15px;
        margin-bottom: 15px;
        flex-wrap: wrap;
      }

      .form-group {
        flex: 1;
        min-width: 150px;
        display: flex;
        flex-direction: column;
      }

      .form-group label {
        margin-bottom: 5px;
        color: #333;
        font-weight: 500;
        font-size: 0.95rem;
      }

      .form-group input,
      .form-group textarea,
      .form-group select {
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 1rem;
        font-family: inherit;
        transition: border-color 0.2s;
      }

      .form-group input:focus,
      .form-group textarea:focus,
      .form-group select:focus {
        outline: none;
        border-color: #ffc107;
        box-shadow: 0 0 0 3px rgba(255, 193, 7, 0.1);
      }

      .form-group input.error,
      .form-group textarea.error,
      .form-group select.error {
        border-color: #dc3545;
      }

      .form-group textarea {
        resize: vertical;
        min-height: 80px;
      }

      .error-message {
        color: #dc3545;
        font-size: 0.85rem;
        margin-top: 3px;
      }

      .help-text {
        color: #666;
        font-size: 0.9rem;
        margin: 0 0 10px 0;
      }

      .amenities-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        gap: 12px;
      }

      .checkbox-group {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .checkbox-group input[type='checkbox'] {
        width: 18px;
        height: 18px;
        cursor: pointer;
      }

      .checkbox-group label {
        cursor: pointer;
        margin: 0;
        font-weight: normal;
      }

      .modal-footer {
        display: flex;
        gap: 10px;
        justify-content: flex-end;
        padding: 20px;
        border-top: 1px solid #eee;
        background-color: #f9f9f9;
      }

      .btn-cancel,
      .btn-submit {
        padding: 12px 24px;
        border: none;
        border-radius: 4px;
        font-size: 1rem;
        cursor: pointer;
        transition: all 0.2s;
        font-weight: 600;
      }

      .btn-cancel {
        background-color: #e9ecef;
        color: #495057;
      }

      .btn-cancel:hover {
        background-color: #dee2e6;
      }

      .btn-submit {
        background-color: #ffc107;
        color: #333;
      }

      .btn-submit:hover:not(:disabled) {
        background-color: #e0a800;
      }

      .btn-submit:disabled {
        background-color: #ccc;
        cursor: not-allowed;
      }

      @media (max-width: 600px) {
        .modal-container {
          width: 95%;
          max-height: 95vh;
        }

        .amenities-grid {
          grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        }
      }
    `,
  ],
})
export class PropertyEditModalComponent implements OnInit {
  @Output() close = new EventEmitter<void>();
  @Output() propertySaved = new EventEmitter<void>();

  isOpen = false;
  isSubmitting = false;
  propertyForm: FormGroup;
  availableAmenities = [
    'Elevador',
    'Portaria 24h',
    'Estacionamento',
    'Piscina',
    'Churrasqueira',
    'Academia',
    'Jardim',
    'Varanda',
  ];
  selectedImages: File[] = [];
  private propertyToEdit: Property | null = null;

  private fb = inject(FormBuilder);
  private propertyService = inject(PropertyService);

  constructor() {
    this.propertyForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      street: ['', Validators.required],
      number: ['', Validators.required],
      neighborhood: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', [Validators.required, Validators.maxLength(2)]],
      zipCode: ['', Validators.required],
      bedrooms: ['', [Validators.required, Validators.min(0)]],
      bathrooms: ['', [Validators.required, Validators.min(0)]],
      area: ['', [Validators.required, Validators.min(1)]],
      rentalPrice: ['', [Validators.required, Validators.min(0)]],
      status: ['available', Validators.required],
      amenities: [[]],
    });
  }

  ngOnInit(): void {}

  openModal(property: Property): void {
    this.propertyToEdit = property;
    this.selectedImages = [];

    // Preencher o formulário com os dados do imóvel
    this.propertyForm.patchValue({
      title: property.title,
      description: property.description,
      street: property.address.street,
      number: property.address.number,
      neighborhood: property.address.neighborhood,
      city: property.address.city,
      state: property.address.state,
      zipCode: property.address.zipCode,
      bedrooms: property.bedrooms,
      bathrooms: property.bathrooms,
      area: property.area,
      rentalPrice: property.rentalPrice,
      status: property.status,
      amenities: property.amenities,
    });

    this.isOpen = true;
  }

  closeModal(): void {
    this.isOpen = false;
    this.close.emit();
  }

  toggleAmenity(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    const amenities = this.propertyForm.get('amenities')?.value || [];

    if (checkbox.checked) {
      if (!amenities.includes(checkbox.value)) {
        amenities.push(checkbox.value);
      }
    } else {
      const index = amenities.indexOf(checkbox.value);
      if (index > -1) {
        amenities.splice(index, 1);
      }
    }

    this.propertyForm.patchValue({ amenities });
  }

  onImagesSelected(files: File[]): void {
    this.selectedImages = files;
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.propertyForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.propertyForm.invalid || !this.propertyToEdit) {
      return;
    }

    this.isSubmitting = true;
    const formValue = this.propertyForm.value;

    const updatedProperty: Partial<Property> = {
      title: formValue.title,
      description: formValue.description,
      address: {
        street: formValue.street,
        number: formValue.number,
        neighborhood: formValue.neighborhood,
        city: formValue.city,
        state: formValue.state,
        zipCode: formValue.zipCode,
      },
      bedrooms: formValue.bedrooms,
      bathrooms: formValue.bathrooms,
      area: formValue.area,
      rentalPrice: formValue.rentalPrice,
      amenities: formValue.amenities,
      status: formValue.status,
      // Manter imagens existentes + adicionar novas
      images: [
        ...this.propertyToEdit.images,
        ...this.selectedImages.map((file) => URL.createObjectURL(file)),
      ],
    };

    this.propertyService.updateProperty(this.propertyToEdit.id, updatedProperty).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.closeModal();
        this.propertySaved.emit();
      },
      error: (err) => {
        console.error('Erro ao atualizar imóvel:', err);
        this.isSubmitting = false;
      },
    });
  }
}
