import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Categoria } from '../categorias/modelos/categoria';
import { Servicio } from '../servicios-barberia/modelos/servicio';
import { CategoriaService } from '../categorias/servicios/categoria.service';
import { ServicioService } from '../servicios-barberia/servicios/servicio.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-servicios-categorias',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './servicios-categorias.component.html',
  styleUrl: './servicios-categorias.component.css'
})
export class ServiciosCategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  servicios: Servicio[] = [];
  serviciosFiltrados: Servicio[] = [];
  categoriaSeleccionada: Categoria | null = null;
  cargando: boolean = true;

  constructor(
    private categoriaService: CategoriaService,
    private servicioService: ServicioService
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarServicios();
  }

  cargarCategorias(): void {
    this.categoriaService.getCategorias().subscribe({
      next: (categorias) => {
        this.categorias = categorias;
      },
      error: (error) => {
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

  cargarServicios(): void {
    this.cargando = true;
    this.servicioService.getServicios().subscribe({
      next: (servicios) => {
        this.servicios = servicios;
        this.serviciosFiltrados = servicios;
        this.cargando = false;
        
        // DEBUG: Verificar URLs de imágenes
        console.log('📸 Servicios cargados:');
        this.servicios.forEach(servicio => {
          console.log(`- ${servicio.nombre}: ${servicio.imagenUrl}`);
        });
      },
      error: (error) => {
        console.error('Error cargando servicios:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Error al cargar los servicios',
          background: '#1a1a1a',
          color: 'white',
          confirmButtonColor: '#d4af37'
        });
        this.cargando = false;
      }
    });
  }

  seleccionarCategoria(categoria: Categoria): void {
    this.categoriaSeleccionada = categoria;
    if (categoria) {
      this.serviciosFiltrados = this.servicios.filter(
        servicio => servicio.objCategoria?.id === categoria.id
      );
    } else {
      this.serviciosFiltrados = this.servicios;
    }
  }

  quitarFiltro(): void {
    this.categoriaSeleccionada = null;
    this.serviciosFiltrados = this.servicios;
  }

  // MANEJO DE ERRORES EN IMÁGENES
  onImageError(servicio: Servicio): void {
    console.log(` Error cargando imagen: ${servicio.imagenUrl}`);
    servicio.imagenUrl = this.getImagen(servicio.nombre);
  }

  getEstadoText(estado: boolean): string {
    return estado ? 'Disponible' : 'No Disponible';
  }

  getEstadoClass(estado: boolean): string {
    return estado ? 'estado-disponible' : 'estado-no-disponible';
  }

  getImagen(nombre: string): string {
    const normalizado = nombre.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, ""); 

    if (normalizado.includes('clasico')) return 'assets/clasico.jpeg';
    if (normalizado.includes('moderno')) return 'assets/moderno.jpeg';
    if (normalizado.includes('barba')) return 'assets/barba.png';
    if (normalizado.includes('ceja')) return 'assets/cejas-hombre.webp';
    if (normalizado.includes('color')) return 'assets/decoloracion.jpeg';

    return 'assets/default.png';
  }
}