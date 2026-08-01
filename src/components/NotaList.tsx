// src/components/NotaList.tsx
import React from "react";
import { Nota } from "../types/Nota";

interface Props {
  notas: Nota[];
}

export const NotaList: React.FC<Props> = ({ notas }) => {
  if (notas.length === 0) return <p>No hay notas para este alumno.</p>;

  return (
    <table className="table mt-3">
      <thead>
        <tr>
          <th>ID</th>
          <th>Alumno</th>
          <th>Materia</th>
          <th>Valor</th>
          <th>Fecha Registro</th>
        </tr>
      </thead>
      <tbody>
        {notas.map((n) => (
          <tr key={n.id}>
            <td>{n.id}</td>
            <td>{n.alumnoNombre}</td>
            <td>{n.materiaNombre}</td>
            <td>{n.valor}</td>
            <td>{n.fechaRegistro}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
