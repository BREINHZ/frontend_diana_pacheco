import axios from "axios";
import { Materia } from "../types/Materia";

const BASE_URL = "http://localhost:8099/api/materias";

export const getMaterias = async (): Promise<Materia[]> => {
  const res = await axios.get(BASE_URL);
  return res.data;
};

export const getMateria = async (id: number): Promise<Materia> => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

export const createMateria = async (nuevo: Omit<Materia, "id">): Promise<void> => {
  await axios.post(BASE_URL, nuevo);
};

export const updateMateria = async (
  id: number,
  actualizado: Omit<Materia, "id">
): Promise<void> => {
  await axios.put(`${BASE_URL}/${id}`, actualizado);
};

export const deleteMateria = async (id: number): Promise<void> => {
  await axios.delete(`${BASE_URL}/${id}`);
};
