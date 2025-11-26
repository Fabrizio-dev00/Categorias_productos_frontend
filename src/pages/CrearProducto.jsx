import { useEffect, useState } from "react";
import { crearProducto } from "../services/ProductoService";
import { getCategorias } from "../services/CategoriaService";
import InputField from "../components/InputField";

export default function CrearProducto() {
  const [form, setForm] = useState({
    nombre: "",
    precio: "",
    categoriaId: "",
  });

  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    getCategorias().then(setCategorias);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre || !form.precio || !form.categoriaId) {
      alert("Completa todos los campos");
      return;
    }

    await crearProducto({
      nombre: form.nombre,
      precio: parseFloat(form.precio),
      categoriaId: parseInt(form.categoriaId),
    });

    alert("Producto creado correctamente");
    setForm({ nombre: "", precio: "", categoriaId: "" });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Registrar Producto</h2>

      <form onSubmit={handleSubmit}>
        <InputField
          label="Nombre del producto"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Ej: Gaseosa"
        />

        <InputField
          label="Precio"
          name="precio"
          type="number"
          value={form.precio}
          onChange={handleChange}
          placeholder="Ej: 5.50"
        />

        <div className="mb-3">
          <label className="form-label">Categoría</label>
          <select
            className="form-select"
            name="categoriaId"
            value={form.categoriaId}
            onChange={handleChange}
          >
            <option value="">Seleccione una categoría</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.nombre}
              </option>
            ))}
          </select>
        </div>

        <button className="btn btn-primary" type="submit">
          Guardar
        </button>
      </form>
    </div>
  );
}
