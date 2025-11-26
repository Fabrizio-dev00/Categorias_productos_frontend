import { useEffect, useState } from "react";
import { getCategorias } from "../services/CategoriaService";

export default function Categorias() {
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    getCategorias().then(data => setCategorias(data));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Categorías</h2>

      <ul className="list-group">
        {categorias.map(cat => (
          <li key={cat.id} className="list-group-item">
            {cat.nombre}
          </li>
        ))}
      </ul>
    </div>
  );
}
