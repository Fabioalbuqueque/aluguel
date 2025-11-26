import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { PropertyFilter } from '../models';

@Component({
  selector: 'app-property-filter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="filter-container">
      <form [formGroup]="filterForm" class="filter-form" (ngSubmit)="onApplyFilter()">
        <div class="filter-row">
          <div class="filter-group">
            <label for="city">Cidade</label>
            <input
              id="city"
              type="text"
              formControlName="city"
              placeholder="Digite a cidade..."
            />
          </div>

          <div class="filter-group">
            <label for="minPrice">Preço Mínimo (R$)</label>
            <input
              id="minPrice"
              type="number"
              formControlName="minPrice"
              placeholder="0"
              min="0"
            />
          </div>

          <div class="filter-group">
            <label for="maxPrice">Preço Máximo (R$)</label>
            <input
              id="maxPrice"
              type="number"
              formControlName="maxPrice"
              placeholder="Sem limite"
              min="0"
            />
          </div>

          <div class="filter-group">
            <label for="bedrooms">Quartos</label>
            <select formControlName="bedrooms">
              <option value="">Qualquer</option>
              <option value="1">1 Quarto</option>
              <option value="2">2 Quartos</option>
              <option value="3">3 Quartos</option>
              <option value="4">4 Quartos</option>
              <option value="5">5+ Quartos</option>
            </select>
          </div>

          <div class="filter-group">
            <label for="status">Status</label>
            <select formControlName="status">
              <option value="">Todos</option>
              <option value="available">Disponível</option>
              <option value="rented">Alugado</option>
              <option value="maintenance">Em Manutenção</option>
            </select>
          </div>

          <div class="filter-actions">
            <button type="submit" class="btn-filter">🔍 Filtrar</button>
            <button type="button" class="btn-reset" (click)="onReset()">
              Limpar
            </button>
          </div>
        </div>
      </form>
    </div>
  `,
  styles: [
    `
      .filter-container {
        background-color: #f9f9f9;
        padding: 20px;
        border-radius: 8px;
        margin-bottom: 20px;
        border: 1px solid #eee;
      }

      .filter-form {
        width: 100%;
      }

      .filter-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 15px;
        align-items: flex-end;
      }

      .filter-group {
        display: flex;
        flex-direction: column;
      }

      .filter-group label {
        margin-bottom: 5px;
        color: #333;
        font-weight: 600;
        font-size: 0.9rem;
      }

      .filter-group input,
      .filter-group select {
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 1rem;
        font-family: inherit;
        transition: border-color 0.2s;
      }

      .filter-group input:focus,
      .filter-group select:focus {
        outline: none;
        border-color: #007bff;
        box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
      }

      .filter-actions {
        display: flex;
        gap: 10px;
        flex-direction: column;
        justify-content: flex-end;
      }

      .btn-filter,
      .btn-reset {
        padding: 10px 20px;
        border: none;
        border-radius: 4px;
        font-size: 1rem;
        cursor: pointer;
        transition: all 0.2s;
        font-weight: 600;
      }

      .btn-filter {
        background-color: #007bff;
        color: white;
      }

      .btn-filter:hover {
        background-color: #0056b3;
      }

      .btn-reset {
        background-color: #e9ecef;
        color: #495057;
      }

      .btn-reset:hover {
        background-color: #dee2e6;
      }

      @media (max-width: 768px) {
        .filter-row {
          grid-template-columns: 1fr;
        }

        .filter-actions {
          flex-direction: row;
        }
      }
    `,
  ],
})
export class PropertyFilterComponent {
  @Output() filterApplied = new EventEmitter<PropertyFilter>();

  filterForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      city: [''],
      minPrice: [''],
      maxPrice: [''],
      bedrooms: [''],
      status: [''],
    });
  }

  onApplyFilter(): void {
    const formValue = this.filterForm.value;

    const filter: PropertyFilter = {};

    if (formValue.city) filter.city = formValue.city;
    if (formValue.minPrice) filter.minPrice = Number(formValue.minPrice);
    if (formValue.maxPrice) filter.maxPrice = Number(formValue.maxPrice);
    if (formValue.bedrooms) filter.bedrooms = Number(formValue.bedrooms);
    if (formValue.status) filter.status = formValue.status as 'available' | 'rented' | 'maintenance';

    this.filterApplied.emit(filter);
  }

  onReset(): void {
    this.filterForm.reset();
    this.filterApplied.emit({});
  }
}
