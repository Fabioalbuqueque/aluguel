import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="isOpen" class="dialog-overlay" (click)="cancel()">
      <div class="dialog-container" (click)="$event.stopPropagation()">
        <div class="dialog-header">
          <h3>{{ title }}</h3>
        </div>

        <div class="dialog-body">
          <p>{{ message }}</p>
        </div>

        <div class="dialog-footer">
          <button class="btn-cancel" (click)="cancel()">{{ cancelText }}</button>
          <button class="btn-confirm" (click)="confirm()">{{ confirmText }}</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .dialog-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1001;
      }

      .dialog-container {
        background: white;
        border-radius: 8px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        max-width: 400px;
        width: 90%;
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

      .dialog-header {
        padding: 20px;
        border-bottom: 1px solid #eee;
        background-color: #f9f9f9;
      }

      .dialog-header h3 {
        margin: 0;
        color: #333;
      }

      .dialog-body {
        padding: 20px;
        color: #666;
      }

      .dialog-body p {
        margin: 0;
        line-height: 1.5;
      }

      .dialog-footer {
        display: flex;
        gap: 10px;
        justify-content: flex-end;
        padding: 20px;
        border-top: 1px solid #eee;
        background-color: #f9f9f9;
      }

      .btn-cancel,
      .btn-confirm {
        padding: 10px 20px;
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

      .btn-confirm {
        background-color: #dc3545;
        color: white;
      }

      .btn-confirm:hover {
        background-color: #c82333;
      }
    `,
  ],
})
export class ConfirmDialogComponent {
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  isOpen = false;
  title = 'Confirmar';
  message = 'Tem certeza que deseja continuar?';
  confirmText = 'Confirmar';
  cancelText = 'Cancelar';

  open(options: {
    title?: string;
    message?: string;
    confirmText?: string;
    cancelText?: string;
  }): void {
    if (options.title) this.title = options.title;
    if (options.message) this.message = options.message;
    if (options.confirmText) this.confirmText = options.confirmText;
    if (options.cancelText) this.cancelText = options.cancelText;
    this.isOpen = true;
  }

  confirm(): void {
    this.isOpen = false;
    this.confirmed.emit();
  }

  cancel(): void {
    this.isOpen = false;
    this.cancelled.emit();
  }
}
