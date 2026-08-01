import { useState } from "react";
import { MateriaForm } from "../components/MateriaForm";
import { MateriaList } from "../components/MateriaList";

export const MateriaPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | undefined>();
  const [reloadKey, setReloadKey] = useState<number>(0);

  const handleSaved = () => {
    setSelectedId(undefined);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className="container mt-4">
      <MateriaForm selectedId={selectedId} onSaved={handleSaved} />
      <hr />
      <MateriaList key={reloadKey} onEdit={setSelectedId} />
    </div>
  );
};
