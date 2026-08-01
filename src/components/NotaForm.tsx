// src/components/NotaForm.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";

interface NotaFormProps {
  onSaved?: () => void; // callback después de guardar
}

interface Alumno {
  id: number;
  nombre: string;
}

interface Materia {
  id: number;
  nombre: string;
}

export const NotaForm: React.FC<NotaFormProps> = ({ onSaved }) => {
  const [valor, setValor] = useState<number>(0);
  const [alumnoId, setAlumnoId] = useState<number | "">("");
  const [materiaId, setMateriaId] = useState<number | "">("");
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = "http://localhost:8099/api";

  // Cargar alumnos y materias
  useEffect(() => {
    axios.get(`${API_URL}/alumnos`)
      .then(res => setAlumnos(res.data))
      .catch(err => console.error(err));

    axios.get(`${API_URL}/materias`)
      .then(res => setMaterias(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!alumnoId || !materiaId) {
      setError("Debes seleccionar un alumno y una materia");
      return;
    }

    if (valor < 1 || valor > 5) {
      setError("El valor de la nota debe estar entre 1 y 5");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const nuevaNota = { valor, alumnoId, materiaId };
      await axios.post(`${API_URL}/notas`, nuevaNota);

      setValor(0);
      setAlumnoId("");
      setMateriaId("");
      setSuccess("Nota registrada correctamente!");

      if (onSaved) onSaved();
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || "Error registrando la nota");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Registrar Nota</h3>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {success && <div style={{ color: "green" }}>{success}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Alumno:</label>
          <select value={alumnoId} onChange={(e) => setAlumnoId(Number(e.target.value))}>
            <option value="">Seleccione un alumno</option>
            {alumnos.map(a => (
              <option key={a.id} value={a.id}>{a.nombre}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Materia:</label>
          <select value={materiaId} onChange={(e) => setMateriaId(Number(e.target.value))}>
            <option value="">Seleccione una materia</option>
            {materias.map(m => (
              <option key={m.id} value={m.id}>{m.nombre}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Valor:</label>
          <input
            type="number"
            min={1}
            max={5}
            value={valor}
            onChange={(e) => setValor(Number(e.target.value))}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Guardando..." : "Registrar Nota"}
        </button>
      </form>
    </div>
  );
};
