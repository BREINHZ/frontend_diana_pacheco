import { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { Materia } from "../types/Materia";
import { getMaterias, deleteMateria } from "../api/materiaApi";

interface Props {
  onEdit: (id: number) => void;
}

export const MateriaList: React.FC<Props> = ({ onEdit }) => {
  const [materias, setMaterias] = useState<Materia[]>([]);

  const fetchMaterias = async () => {
    const data = await getMaterias();
    setMaterias(data);
  };

  useEffect(() => {
    fetchMaterias();
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (!window.confirm("¿Seguro que deseas eliminar esta materia?")) return;
    await deleteMateria(id);
    fetchMaterias();
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Código</th>
          <th>Créditos</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {materias.map((m) => (
          <tr key={m.id}>
            <td>{m.id}</td>
            <td>{m.nombre}</td>
            <td>{m.codigo}</td>
            <td>{m.creditos}</td>
            <td>
              <Button
                variant="warning"
                size="sm"
                onClick={() => onEdit(m.id!)}
              >
                Editar
              </Button>{" "}
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(m.id)}
              >
                Eliminar
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};
