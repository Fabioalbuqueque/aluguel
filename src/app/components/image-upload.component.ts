import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="upload-container">
      <div class="upload-area">
        <h3>{{ label }}</h3>

        <!-- Área de drag & drop -->
        <div
          class="drop-zone"
          (drop)="onDrop($event)"
          (dragover)="onDragOver($event)"
          (dragleave)="onDragLeave($event)"
          [class.drag-over]="isDragOver"
        >
          <input
            #fileInput
            type="file"
            multiple
            accept="image/*"
            (change)="onFileSelected($event)"
            style="display: none"
          />

          <div class="drop-content">
            <p class="drop-icon">📁</p>
            <p class="drop-text">
              Arraste imagens aqui ou
              <button type="button" class="link-button" (click)="fileInput.click()">
                clique para selecionar
              </button>
            </p>
            <p class="drop-hint">Formatos suportados: JPG, PNG, GIF (Máx. 5MB cada)</p>
          </div>
        </div>

        <!-- Preview das imagens -->
        <div *ngIf="previewImages.length > 0" class="preview-section">
          <h4>{{ previewImages.length }} imagem(ns) selecionada(s)</h4>
          <div class="preview-grid">
            <div *ngFor="let image of previewImages; let i = index" class="preview-item">
              <img [src]="image.preview" [alt]="'Preview ' + (i + 1)" />
              <button
                type="button"
                class="btn-remove"
                (click)="removeImage(i)"
                title="Remover imagem"
              >
                ×
              </button>
              <p class="image-name">{{ image.file.name }}</p>
            </div>
          </div>
        </div>

        <!-- Mensagens -->
        <div *ngIf="errorMessage" class="error-message">
          ⚠️ {{ errorMessage }}
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .upload-container {
        width: 100%;
      }

      .upload-area h3 {
        margin: 0 0 15px 0;
        color: #333;
        font-size: 1.1rem;
      }

      .drop-zone {
        border: 2px dashed #007bff;
        border-radius: 8px;
        padding: 30px;
        text-align: center;
        cursor: pointer;
        transition: all 0.3s;
        background-color: #f9f9f9;
      }

      .drop-zone:hover {
        border-color: #0056b3;
        background-color: #f0f8ff;
      }

      .drop-zone.drag-over {
        border-color: #28a745;
        background-color: #f0fff4;
        transform: scale(1.02);
      }

      .drop-icon {
        font-size: 2.5rem;
        margin: 0 0 10px 0;
      }

      .drop-text {
        margin: 0 0 8px 0;
        color: #333;
        font-weight: 500;
      }

      .link-button {
        background: none;
        border: none;
        color: #007bff;
        cursor: pointer;
        text-decoration: underline;
        font-size: inherit;
        font-weight: 600;
        padding: 0;
      }

      .link-button:hover {
        color: #0056b3;
      }

      .drop-hint {
        margin: 8px 0 0 0;
        color: #999;
        font-size: 0.9rem;
      }

      .preview-section {
        margin-top: 20px;
      }

      .preview-section h4 {
        margin: 0 0 15px 0;
        color: #333;
      }

      .preview-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
        gap: 15px;
      }

      .preview-item {
        position: relative;
        aspect-ratio: 1;
      }

      .preview-item img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
        border: 1px solid #eee;
      }

      .btn-remove {
        position: absolute;
        top: -10px;
        right: -10px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background-color: #dc3545;
        color: white;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        transition: background-color 0.2s;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
      }

      .btn-remove:hover {
        background-color: #c82333;
      }

      .image-name {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background-color: rgba(0, 0, 0, 0.7);
        color: white;
        padding: 4px 8px;
        margin: 0;
        font-size: 0.75rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        border-radius: 0 0 8px 8px;
      }

      .error-message {
        margin-top: 15px;
        padding: 12px;
        background-color: #f8d7da;
        color: #721c24;
        border: 1px solid #f5c6cb;
        border-radius: 4px;
        font-size: 0.9rem;
      }

      @media (max-width: 600px) {
        .drop-zone {
          padding: 20px;
        }

        .drop-icon {
          font-size: 2rem;
        }

        .preview-grid {
          grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
          gap: 10px;
        }
      }
    `,
  ],
})
export class ImageUploadComponent implements OnInit {
  @Input() label = 'Carregar Imagens';
  @Input() maxFiles = 5;
  @Input() maxFileSize = 5; // MB
  @Output() imagesSelected = new EventEmitter<File[]>();

  previewImages: Array<{ file: File; preview: string }> = [];
  isDragOver = false;
  errorMessage = '';

  ngOnInit(): void {}

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;

    const files = event.dataTransfer?.files;
    if (files) {
      this.handleFiles(files);
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.handleFiles(input.files);
    }
  }

  private handleFiles(files: FileList): void {
    this.errorMessage = '';
    const fileArray = Array.from(files);

    // Validar número máximo de arquivos
    if (this.previewImages.length + fileArray.length > this.maxFiles) {
      this.errorMessage = `Máximo ${this.maxFiles} imagens permitidas. Você tem ${this.previewImages.length} e tentou adicionar ${fileArray.length}.`;
      return;
    }

    // Processar cada arquivo
    fileArray.forEach((file) => {
      // Validar tipo
      if (!file.type.startsWith('image/')) {
        this.errorMessage = `${file.name} não é uma imagem válida.`;
        return;
      }

      // Validar tamanho
      const fileSizeMB = file.size / (1024 * 1024);
      if (fileSizeMB > this.maxFileSize) {
        this.errorMessage = `${file.name} excede o tamanho máximo de ${this.maxFileSize}MB.`;
        return;
      }

      // Criar preview
      const reader = new FileReader();
      reader.onload = (e) => {
        this.previewImages.push({
          file,
          preview: e.target?.result as string,
        });
        this.emitSelectedImages();
      };
      reader.readAsDataURL(file);
    });
  }

  removeImage(index: number): void {
    this.previewImages.splice(index, 1);
    this.errorMessage = '';
    this.emitSelectedImages();
  }

  private emitSelectedImages(): void {
    const files = this.previewImages.map((img) => img.file);
    this.imagesSelected.emit(files);
  }

  getFiles(): File[] {
    return this.previewImages.map((img) => img.file);
  }

  clearImages(): void {
    this.previewImages = [];
    this.errorMessage = '';
  }
}
