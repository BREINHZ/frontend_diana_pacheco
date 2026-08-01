import { useEffect, useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { Alumno } from "../types/Alumno";
import {
  createAlumno,
  updateAlumno,
  getAlumnoById
} from "../api/alumnoApi";

interface Props {
  selectedId?: number | null;
  onSaved: () => void;
}

export const AlumnoForm: React.FC<Props> = ({ selectedId, onSaved }) => {
  const [form, setForm] = useState<Alumno>({
    nombre: "",
    apellido: "",
    email: "",
    fechaNacimiento: ""
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // ----------------------
  // Cargar alumno si hay ID
  // ----------------------
  useEffect(() => {
    if (!selectedId) {
      setForm({
        nombre: "",
        apellido: "",
        email: "",
        fechaNacimiento: ""
      });
      return;
    }

    const cargarAlumno = async () => {
      try {
        const data = await getAlumnoById(selectedId);

        setForm({
          nombre: data.nombre ?? "",
          apellido: data.apellido ?? "",
          email: data.email ?? "",
          fechaNacimiento: data.fechaNacimiento ?? ""
        });
      } catch (err) {
        console.error(err);
        setError("Error al cargar el alumno");
      }
    };

    cargarAlumno();
  }, [selectedId]);

  // ----------------------
  // Cambios de inputs
  // ----------------------
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ----------------------
  // Guardar / actualizar
  // ----------------------
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const dto = {
      nombre: form.nombre,
      apellido: form.apellido,
      email: form.email,
      fechaNacimiento: form.fechaNacimiento
    };

    try {
      if (selectedId) {
        await updateAlumno(selectedId, dto);
        setSuccess("Alumno actualizado con éxito");
      } else {
        await createAlumno(dto);
        setSuccess("Alumno creado con éxito");
      }

      setForm({
        nombre: "",
        apellido: "",
        email: "",
        fechaNacimiento: ""
      });

      onSaved();
    } catch (err) {
      console.error(err);
      setError("Error al guardar el alumno");
    }
  };

  return (
    <div>
      <h3 className="mb-3 text-primary">
        {selectedId ? "Editar Alumno" : "Registrar Alumno"}
      </h3>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Apellido</Form.Label>
          <Form.Control
            type="text"
            name="apellido"
            value={form.apellido}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Fecha de nacimiento</Form.Label>
          <Form.Control
            type="date"
            name="fechaNacimiento"
            value={form.fechaNacimiento}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          {selectedId ? "Actualizar" : "Guardar"}
        </Button>

        {error && (
          <Alert variant="danger" className="mt-3">
            {error}
          </Alert>
        )}

        {success && (
          <Alert variant="success" className="mt-3">
            {success}
          </Alert>
        )}
      </Form>
    </div>
  );
};
