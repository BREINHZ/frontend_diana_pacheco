// src/api/notasPorAlumnoApi.ts
import axios from "axios";
import { Nota } from "../types/Nota";

const API_URL = "http://localhost:8099/api";

export const notasPorAlumnoApi = {
  listar: async (alumnoId: number): Promise<Nota[]> => {
    const response = await axios.post(`${API_URL}/notas/listar-por-alumno`, { alumnoId });
    return response.data;
  }
};
