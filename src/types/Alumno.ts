export interface Alumno {
  id?: number;              // opcional, lo genera el backend
  nombre: string;
  apellido: string;
  email: string;
  fechaNacimiento: string;  // LocalDate → string (ISO: yyyy-MM-dd)
}
