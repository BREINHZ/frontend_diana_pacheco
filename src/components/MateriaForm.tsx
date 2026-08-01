import { useEffect, useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { Materia } from "../types/Materia";
import { createMateria, updateMateria, getMateria } from "../api/materiaApi";

interface Props {
  selectedId?: number | null;
  onSaved: () => void;
}

export const MateriaForm: React.FC<Props> = ({ selectedId, onSaved }) => {
  const [form, setForm] = useState<Materia>({
    nombre: "",
    codigo: "",
    creditos: 0
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedId) {
      setForm({ nombre: "", codigo: "", creditos: 0 });
      return;
    }

    const cargarMateria = async () => {
      try {
        const data = await getMateria(selectedId);
        setForm({
          nombre: data.nombre ?? "",
          codigo: data.codigo ?? "",
          creditos: data.creditos ?? 0
        });
      } catch (err) {
        console.error(err);
        setError("Error al cargar la materia");
      }
    };

    cargarMateria();
  }, [selectedId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "creditos" ? Number(value) : value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const dto = {
      nombre: form.nombre,
      codigo: form.codigo,
      creditos: form.creditos
    };

    try {
      if (selectedId) {
        await updateMateria(selectedId, dto);
        setSuccess("Materia actualizada con éxito");
      } else {
        await createMateria(dto);
        setSuccess("Materia creada con éxito");
      }

      setForm({ nombre: "", codigo: "", creditos: 0 });
      onSaved();
    } catch (err) {
      console.error(err);
      setError("Error al guardar la materia");
    }
  };

  return (
    <div>
      <h3 className="mb-3 text-primary">
        {selectedId ? "Editar Materia" : "Registrar Materia"}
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
          <Form.Label>Código</Form.Label>
          <Form.Control
            type="text"
            name="codigo"
            value={form.codigo}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Créditos</Form.Label>
          <Form.Control
            type="number"
            name="creditos"
            value={form.creditos}
            onChange={handleChange}
            min={1}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          {selectedId ? "Actualizar" : "Guardar"}
        </Button>

        {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
        {success && <Alert variant="success" className="mt-3">{success}</Alert>}
      </Form>
    </div>
  );
};
