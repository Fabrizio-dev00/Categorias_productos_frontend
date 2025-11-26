import { useEffect, useState } from "react";
import { getProductos } from "../services/ProductoService";

export default function Productos() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    getProductos().then(setProductos);
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Productos</h2>

      <ul className="list-group">
        {productos.map((p) => (
          <li key={p.id} className="list-group-item">
            <strong>{p.nombre}</strong> — S/ {p.precio}  
            <br />
            <small className="text-muted">
              Categoría: {p.categoria?.nombre}
            </small>
          </li>
        ))}
      </ul>
    </div>
  );
}
