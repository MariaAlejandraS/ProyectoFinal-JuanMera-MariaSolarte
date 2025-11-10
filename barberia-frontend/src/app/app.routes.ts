import { Routes } from '@angular/router';
import { ServiciosComponent } from './servicios-barberia/listar-servicio/servicios.component';
import { FormRegistrarComponent } from './servicios-barberia/registrar-servicio/form.component';
import { FormActualizarComponent } from './servicios-barberia/actualizar-servicio/form-actualizar.component';
import { ServiciosCategoriasComponent } from './ver-servicios-categorias/servicios-categorias.component';
import { OfertasComponent } from './ofertas/ofertas.component';
import { CuponesComponent } from './cupones/cupones.component';
import { AyudaComponent } from './ayuda/ayuda.component';

export const routes: Routes = [
  { path: '', redirectTo: '/servicios', pathMatch: 'full' },
  { path: 'servicios', component: ServiciosComponent },
  { path: 'registrar', component: FormRegistrarComponent },
  { path: 'actualizar/:id', component: FormActualizarComponent },
  { path: 'categorias', component: ServiciosCategoriasComponent },
  { path: 'ofertas', component: OfertasComponent },
  { path: 'cupones', component: CuponesComponent },
  { path: 'ayuda', component: AyudaComponent },
  { path: '**', redirectTo: '/servicios' }
];