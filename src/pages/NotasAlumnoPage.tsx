// src/pages/NotasAlumnoPage.tsx
import React, { useEffect, useState } from "react";
import { NotaList } from "../components/NotaList";
import { notasPorAlumnoApi } from "../api/notasPorAlumnoApi";
import { Nota } from "../types/Nota";
import { Alumno } from "../types/Nota";
import axios from "axios";

export const NotasAlumnoPage: React.FC = () => {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [selectedAlumnoId, setSelectedAlumnoId] = useState<number | "">("");
  const [notas, setNotas] = useState<Nota[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_URL = "http://localhost:8099/api";

  // Cargar alumnos al inicio
  useEffect(() => {
    axios
      .get(`${API_URL}/alumnos`)
      .then((res) => setAlumnos(res.data))
      .catch((err) => console.error(err));
  }, []);

  const listarNotas = async () => {
    if (!selectedAlumnoId) return;

    setLoading(true);
    setError("");
    try {
      const data = await notasPorAlumnoApi.listar(selectedAlumnoId);
      setNotas(data);
    } catch (err: any) {
      console.error(err);
      setError("Error al listar las notas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Notas por Alumno</h2>

      <div className="mb-3">
        <label>Seleccionar Alumno:</label>
        <select
          value={selectedAlumnoId}
          onChange={(e) => setSelectedAlumnoId(Number(e.target.value))}
          className="form-select"
        >
          <option value="">--Seleccione un alumno--</option>
          {alumnos.map((a) => (
            <option key={a.id} value={a.id}>
              {a.nombre}
            </option>
          ))}
        </select>
        <button
          className="btn btn-primary mt-2"
          onClick={listarNotas}
          disabled={!selectedAlumnoId || loading}
        >
          {loading ? "Cargando..." : "Listar Notas"}
        </button>
      </div>

      {error && <div className="text-danger">{error}</div>}

      <NotaList notas={notas} />
    </div>
  );
};
