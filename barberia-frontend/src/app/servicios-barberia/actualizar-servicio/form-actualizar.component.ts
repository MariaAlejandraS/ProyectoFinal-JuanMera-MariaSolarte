import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule, ActivatedRoute } from '@angular/router';
import { Servicio } from '../modelos/servicio';
import { Categoria } from '../../categorias/modelos/categoria';
import { ServicioService } from '../servicios/servicio.service';
import { CategoriaService } from '../../categorias/servicios/categoria.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form-actualizar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './form-actualizar.component.html',
  styleUrl: './form-actualizar.component.css'
})
export class FormActualizarComponent implements OnInit {
  public servicio: Servicio = new Servicio();
  public categorias: Categoria[] = [];
  public titulo: string = 'Actualizar Servicio';
  public submitted: boolean = false;
  
  // PROPIEDADES PARA MANEJO DE IMÁGENES
  public imagePreview: string | ArrayBuffer | null = null;
  public selectedFile: File | null = null;

  constructor(
    private categoriaService: CategoriaService,
    private servicioService: ServicioService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const servicioId = this.route.snapshot.paramMap.get('id');
    
    this.cargarCategorias();
    
    if (servicioId) {
      this.cargarServicio(+servicioId);
    }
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

  cargarServicio(id: number): void {
    this.servicioService.getServicioById(id).subscribe({
      next: (servicio) => {
        this.servicio.id = servicio.id;
        this.servicio.nombre = servicio.nombre;
        this.servicio.descripcion = servicio.descripcion;
        this.servicio.precio = servicio.precio;
        this.servicio.duracionMinutos = servicio.duracionMinutos;
        this.servicio.estado = servicio.estado;
        this.servicio.imagenUrl = servicio.imagenUrl;
        this.servicio.createAt = servicio.createAt;
        
        // MOSTRAR PREVIEW DE IMAGEN ACTUAL
        if (servicio.imagenUrl) {
          this.imagePreview = servicio.imagenUrl;
        }
        
        if (servicio.objCategoria) {
          const categoriaEncontrada = this.categorias.find(
            cat => cat.id === servicio.objCategoria?.id
          );
          this.servicio.objCategoria = categoriaEncontrada || null;
        }
      },
      error: (error: Error) => {
        console.error('Error cargando servicio:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error al cargar el servicio',
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37'
        });
        this.router.navigate(['/servicios']);
      }
    });
  }

  // MÉTODOS PARA MANEJO DE IMÁGENES
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    
    if (file) {
      console.log('📁 Archivo seleccionado para actualizar:', file.name, file.size, file.type);
      
      // Validar tipo de archivo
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

      // Validar tamaño (2MB)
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
      
      // Limpiar URL si existe
      this.servicio.imagenUrl = '';
      
      // Crear preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
        console.log('🖼️ Preview generado para actualización');
      };
      reader.readAsDataURL(file);
    }
  }

  onUrlChange(): void {
    if (this.servicio.imagenUrl) {
      // Limpiar archivo seleccionado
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

  actualizarServicio(): void {
    this.submitted = true;

    // Validaciones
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

    console.log('🔄 Iniciando actualización de servicio...');
    
    // Lógica de upload si hay archivo seleccionado
    if (this.selectedFile) {
      this.uploadImageAndUpdateService();
    } else {
      this.updateService();
    }
  }

  uploadImageAndUpdateService(): void {
    if (!this.selectedFile) {
      this.updateService();
      return;
    }

    console.log(' Subiendo nueva imagen antes de actualizar...');

    this.servicioService.uploadImage(this.selectedFile).subscribe({
      next: (response: any) => {
        console.log(' Respuesta del upload:', response);
        
        if (response.imageUrl) {
          this.servicio.imagenUrl = response.imageUrl;
          console.log(' Nueva URL asignada:', this.servicio.imagenUrl);
        } else {
          console.warn(' No se recibió imageUrl en la respuesta');
        }
        
        this.updateService();
      },
      error: (error: Error) => {
        console.error(' Error en upload durante actualización:', error);
        Swal.fire({
          icon: 'warning',
          title: 'Imagen no subida',
          text: `Error: ${error.message || 'No se pudo subir la nueva imagen'}`,
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37',
          showCancelButton: true,
          confirmButtonText: 'Actualizar sin cambiar imagen',
          cancelButtonText: 'Cancelar'
        }).then((result) => {
          if (result.isConfirmed) {
            this.updateService();
          }
        });
      }
    });
  }

  updateService(): void {
    console.log(' Actualizando servicio con datos:', this.servicio);

    this.servicioService.updateServicio(this.servicio.id, this.servicio).subscribe({
      next: (servicioActualizado: Servicio) => {
        console.log(' Servicio actualizado:', servicioActualizado);
        Swal.fire({
          icon: 'success',
          title: '¡Actualizado!',
          text: 'Servicio actualizado correctamente',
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
        console.error(' Error al actualizar servicio:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: `Error al actualizar el servicio: ${error.message || 'Verifique la conexión'}`,
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37'
        });
      }
    });
  }
}