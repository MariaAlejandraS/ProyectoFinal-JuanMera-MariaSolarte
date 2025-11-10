import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Servicio } from '../modelos/servicio';
import { ServicioService } from '../servicios/servicio.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent implements OnInit {
  servicios: Servicio[] = [];
  serviciosFiltrados: Servicio[] = [];
  titulo: string = 'Servicios de la Barbería';
  cargando: boolean = true;

  constructor(private servicioService: ServicioService) {}

  ngOnInit(): void {
    this.cargarServicios();
  }

  cargarServicios(): void {
    this.cargando = true;
    this.servicioService.getServicios().subscribe({
      next: (servicios) => {
        this.servicios = servicios;
        this.serviciosFiltrados = servicios;
        this.cargando = false;
      },
      error: (error) => {
        console.error('Error:', error);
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

  eliminarServicio(servicio: Servicio): void {
    Swal.fire({
      title: '¿Estás seguro?',
      text: `¿Eliminar "${servicio.nombre}"?`,
      icon: 'warning',
      background: '#1a1a1a',
      color: 'white',
      showCancelButton: true,
      confirmButtonColor: '#d4af37',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.servicioService.deleteServicio(servicio.id).subscribe({
          next: (resultado) => {
            // ✅ ELIMINACIÓN INMEDIATA
            this.servicios = this.servicios.filter(s => s.id !== servicio.id);
            this.serviciosFiltrados = this.serviciosFiltrados.filter(s => s.id !== servicio.id);
            
            Swal.fire({
              icon: 'success',
              title: '¡Eliminado!',
              text: 'Servicio eliminado correctamente',
              background: '#1a1a1a',
              color: 'white',
              confirmButtonColor: '#d4af37',
              timer: 1500,
              showConfirmButton: false
            });
          },
          error: (error) => {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Error al eliminar el servicio',
              background: '#1a1a1a',
              color: 'white',
              confirmButtonColor: '#d4af37'
            });
          }
        });
      }
    });
  }

  getEstadoText(estado: boolean): string {
    return estado ? 'Disponible' : 'No Disponible';
  }

  getEstadoClass(estado: boolean): string {
    return estado ? 'estado-disponible' : 'estado-no-disponible';
  }
}