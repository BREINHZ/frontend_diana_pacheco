import axios from "axios";
import { Alumno } from "../types/Alumno";

const BASE_URL = "http://localhost:8099/api/alumnos";

// Obtener todos
export const getAlumnos = async (): Promise<Alumno[]> => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

// Obtener por id
export const getAlumnoById = async (id: number): Promise<Alumno> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

// Crear alumno (sin id)
export const createAlumno = async (
  alumno: Omit<Alumno, "id">
): Promise<Alumno> => {
  const res = await axios.post(BASE_URL, alumno);
  return res.data;
};

// Actualizar alumno
export const updateAlumno = async (
  id: number,
  alumno: Omit<Alumno, "id">
): Promise<Alumno> => {
  const res = await axios.put(`${BASE_URL}/${id}`, alumno);
  return res.data;
};

// Eliminar alumno
export const deleteAlumno = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};

// Buscar por nombre
export const buscarAlumnosPorNombre = async (
  nombre: string
): Promise<Alumno[]> => {
  const res = await axios.get(`${BASE_URL}/buscar`, {
    params: { nombre }
  });
  return res.data;
};
