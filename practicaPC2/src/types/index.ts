
export interface Estudiante {
    id: string;
    nombre: string;
    dni:string;
    email:string;
}
export interface Materia {
    id: string;
    nombre: string;
    codigo:string;
    ubicacion:string;
}
export interface ResumenAsistencia {
    materia: string;
    faltas: number;
}