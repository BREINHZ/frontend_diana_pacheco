import { useState } from "react";
import { AlumnoForm } from "../components/AlumnoForm";
import { AlumnoList } from "../components/AlumnoList";

export const AlumnoPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | undefined>(); // Para editar
  const [reloadKey, setReloadKey] = useState<number>(0);              // Para refrescar lista

  // Se llama desde el form después de crear/editar
  const handleSaved = () => {
    setSelectedId(undefined);          // Limpiar selección de edición
    setReloadKey((prev) => prev + 1);  // Refrescar lista
  };

  return (
    <div className="container mt-4">
      <AlumnoForm selectedId={selectedId} onSaved={handleSaved} />
      <hr />
      <AlumnoList key={reloadKey} onEdit={setSelectedId} />
    </div>
  );
};
