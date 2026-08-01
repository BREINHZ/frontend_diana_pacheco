// src/types/nota.ts
export interface Nota {
  id: number;
  valor: number;
  fechaRegistro: string;
  alumnoNombre: string;
  materiaNombre: string;
}

export interface Alumno {
  id: number;
  nombre: string;
}
