import { useEffect, useState } from "react";
import { Table, Button } from "react-bootstrap";
import { Alumno } from "../types/Alumno";
import { getAlumnos, deleteAlumno } from "../api/alumnoApi";

interface Props {
  onEdit: (id: number) => void;
}

export const AlumnoList: React.FC<Props> = ({ onEdit }) => {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);

  const fetchAlumnos = async () => {
    const data = await getAlumnos();
    setAlumnos(data);
  };

  useEffect(() => {
    fetchAlumnos();
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (!window.confirm("¿Seguro que deseas eliminar este alumno?")) return;

    await deleteAlumno(id);
    fetchAlumnos();
  };

  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Email</th>
          <th>Fecha Nacimiento</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {alumnos.map((a) => (
          <tr key={a.id}>
            <td>{a.id}</td>
            <td>{a.nombre}</td>
            <td>{a.apellido}</td>
            <td>{a.email}</td>
            <td>{a.fechaNacimiento}</td>
            <td>
              <Button
                variant="warning"
                size="sm"
                onClick={() => onEdit(a.id!)}
              >
                Editar
              </Button>{" "}
              <Button
                variant="danger"
                size="sm"
                onClick={() => handleDelete(a.id)}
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
