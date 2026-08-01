// src/api/notaApi.ts
import axios from "axios";
import { NotaDTO } from "../types/NotaDTO";

const BASE_URL = "http://localhost:8099/api/notas"; // tu backend en el puerto 8099

export const notaApi = {
  // Registrar una nota
  registrarNota: async (nota: NotaDTO): Promise<NotaDTO> => {
    const response = await axios.post<NotaDTO>(BASE_URL, nota);
    return response.data;
  },

  // Listar notas por alumno (opcional)
  listarNotasPorAlumno: async (alumnoId: number): Promise<NotaDTO[]> => {
    const response = await axios.get<NotaDTO[]>(`${BASE_URL}/alumno/${alumnoId}`);
    return response.data;
  }
};
