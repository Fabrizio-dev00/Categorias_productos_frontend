import InputField from "../components/InputField";
import { crearCategoria } from "../services/CategoriaService";

export default function CrearCategoria() {
  const { form, handleChange, resetForm } = useForm({ nombre: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre.trim()) {
      alert("El nombre no puede estar vacío");
      return;
    }

    await crearCategoria(form);
    alert("Categoría registrada");
    resetForm();
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Registrar Categoría</h2>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Nombre de la categoría"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej: Bebidas"
        />

        <button className="btn btn-primary" type="submit">
          Guardar
        </button>
      </form>
    </div>
  );
}
