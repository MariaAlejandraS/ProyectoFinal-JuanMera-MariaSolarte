import { Categoria } from "../../categorias/modelos/categoria";

export class Servicio {
    id: number = 0;
    nombre: string = "";
    descripcion: string = "";
    precio: number = 0;
    duracionMinutos: number = 0;
    estado: boolean = true;
    createAt: string = "";
    objCategoria: Categoria | null = null;
    imagenUrl: string = "";
}