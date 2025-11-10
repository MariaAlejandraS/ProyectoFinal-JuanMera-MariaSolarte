import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Servicio } from '../modelos/servicio';
import { Categoria } from '../../categorias/modelos/categoria';
import { ServicioService } from '../servicios/servicio.service';
import { CategoriaService } from '../../categorias/servicios/categoria.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form-registrar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormRegistrarComponent implements OnInit {
  public servicio: Servicio = new Servicio();
  public categorias: Categoria[] = [];
  public titulo: string = 'Registrar Servicio';
  public submitted: boolean = false;
  
  public imagePreview: string | ArrayBuffer | null = null;
  public selectedFile: File | null = null;

  constructor(
    private categoriaService: CategoriaService,
    private servicioService: ServicioService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.servicio.estado = true;
    this.servicio.objCategoria = null;
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (categorias: Categoria[]) => {
        this.categorias = categorias;
      },
      error: (error: Error) => {
        console.error('Error cargando categorías:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error al cargar las categorías',
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37'
        });
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (file) {
      console.log('📁 Archivo seleccionado:', file.name, file.size, file.type);
      
      if (!file.type.match('image.*')) {
        Swal.fire({
          icon: 'error',
          title: 'Tipo de archivo inválido',
          text: 'Solo se permiten archivos de imagen (JPG, PNG, JPEG)',
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37'
        });
        this.clearFileInput();
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        Swal.fire({
          icon: 'error',
          title: 'Archivo muy grande',
          text: 'La imagen no debe superar los 2MB',
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37'
        });
        this.clearFileInput();
        return;
      }

      this.selectedFile = file;
      this.servicio.imagenUrl = '';
      
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
        console.log('🖼️ Preview generado');
      };
      reader.readAsDataURL(file);
    }
  }

  onUrlChange(): void {
    if (this.servicio.imagenUrl) {
      this.selectedFile = null;
      this.clearFileInput();
      this.imagePreview = this.servicio.imagenUrl;
    }
  }

  removePreview(): void {
    this.imagePreview = null;
    this.selectedFile = null;
    this.servicio.imagenUrl = '';
    this.clearFileInput();
  }

  clearFileInput(): void {
    const fileInput = document.getElementById('imagenFile') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  registrarServicio(): void {
    this.submitted = true;

    if (!this.servicio.nombre || !this.servicio.precio || 
        !this.servicio.duracionMinutos || !this.servicio.objCategoria) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor complete todos los campos requeridos',
        background: '#1a1a1a',
        color: 'white',
        confirmButtonColor: '#d4af37'
      });
      return;
    }

    console.log('🚀 Iniciando registro de servicio...');
    
    if (this.selectedFile) {
      this.uploadImageAndCreateService();
    } else {
      this.createService();
    }
  }

  uploadImageAndCreateService(): void {
    if (!this.selectedFile) {
      this.createService();
      return;
    }

    console.log('🔼 Subiendo imagen antes de crear servicio...');

    this.servicioService.uploadImage(this.selectedFile).subscribe({
      next: (response: any) => {
        console.log('✅ Respuesta del upload:', response);
        
        if (response.imageUrl) {
          this.servicio.imagenUrl = response.imageUrl;
          console.log('🖼️ URL asignada:', this.servicio.imagenUrl);
        } else {
          console.warn('⚠️ No se recibió imageUrl en la respuesta');
        }
        
        this.createService();
      },
      error: (error: Error) => {
        console.error('❌ Error en upload:', error);
        Swal.fire({
          icon: 'warning',
          title: 'Imagen no subida',
          text: `Error: ${error.message || 'No se pudo subir la imagen'}`,
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37',
          showCancelButton: true,
          confirmButtonText: 'Crear sin imagen',
          cancelButtonText: 'Cancelar'
        }).then((result) => {
          if (result.isConfirmed) {
            this.createService();
          }
        });
      }
    });
  }

  createService(): void {
    console.log('📝 Creando servicio con datos:', this.servicio);

    this.servicioService.createServicio(this.servicio).subscribe({
      next: (servicioCreado: Servicio) => {
        console.log('✅ Servicio creado:', servicioCreado);
        Swal.fire({
          icon: 'success',
          title: '¡Éxito!',
          text: 'Servicio registrado correctamente',
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37'
        }).then((result) => {
          if (result.isConfirmed) {
            this.router.navigate(['/servicios']);
          }
        });
      },
      error: (error: Error) => {
        console.error('❌ Error al crear servicio:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: `Error al registrar el servicio: ${error.message || 'Verifique la conexión'}`,
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37'
        });
      }
    });
  }
}