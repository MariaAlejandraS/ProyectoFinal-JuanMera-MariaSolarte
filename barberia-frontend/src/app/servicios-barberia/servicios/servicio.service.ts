import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Servicio } from '../modelos/servicio';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {
  private httpHeaders = new HttpHeaders({ 'Content-Type': 'application/json' });
  private urlEndPoint: string = 'http://localhost:5000/api/servicios';

  constructor(private http: HttpClient) { }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('Error en ServicioService:', error);
    let errorMessage = 'Error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Código: ${error.status}\nMensaje: ${error.error?.message || error.message}`;
    }
    
    return throwError(() => new Error(errorMessage));
  }

  getServicios(): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(this.urlEndPoint)
      .pipe(catchError(this.handleError));
  }

  getServicioById(id: number): Observable<Servicio> {
    return this.http.get<Servicio>(`${this.urlEndPoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  createServicio(servicio: Servicio): Observable<Servicio> {
    const servicioParaBackend = {
      nombre: servicio.nombre,
      descripcion: servicio.descripcion,
      precio: servicio.precio,
      duracionMinutos: servicio.duracionMinutos,
      estado: servicio.estado,
      imagenUrl: servicio.imagenUrl,
      objCategoria: {
        id: servicio.objCategoria?.id
      }
    };
    
    return this.http.post<Servicio>(this.urlEndPoint, servicioParaBackend, { headers: this.httpHeaders })
      .pipe(catchError(this.handleError));
  }

  updateServicio(id: number, servicio: Servicio): Observable<Servicio> {
    const servicioParaBackend = {
      nombre: servicio.nombre,
      descripcion: servicio.descripcion,
      precio: servicio.precio,
      duracionMinutos: servicio.duracionMinutos,
      estado: servicio.estado,
      imagenUrl: servicio.imagenUrl,
      objCategoria: {
        id: servicio.objCategoria?.id
      }
    };
    
    return this.http.put<Servicio>(`${this.urlEndPoint}/${id}`, servicioParaBackend, { headers: this.httpHeaders })
      .pipe(catchError(this.handleError));
  }

  deleteServicio(id: number): Observable<boolean> {
    return this.http.delete<boolean>(`${this.urlEndPoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  // MÉTODO UPLOAD SIMPLIFICADO
  uploadImage(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', file, file.name);
    
    console.log(' Subiendo imagen:', file.name, file.size);
    
    return this.http.post('http://localhost:5000/api/upload', formData)
      .pipe(catchError(this.handleError));
  }
}