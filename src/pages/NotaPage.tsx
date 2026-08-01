// src/pages/NotaPage.tsx
import React from "react";
import { NotaForm } from "../components/NotaForm";

export const NotaPage: React.FC = () => {
  return (
    <div className="container mt-4">
      <h2>Registrar Nueva Nota</h2>
      <NotaForm />
    </div>
  );
};
