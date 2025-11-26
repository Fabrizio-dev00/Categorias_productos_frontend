import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Microservicios</Link>

      <div className="collapse navbar-collapse">
        <ul className="navbar-nav me-auto">

          <li className="nav-item">
            <Link className="nav-link" to="/categorias">Categorías</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/categorias/nuevo">Nueva Categoría</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/productos">Productos</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/productos/nuevo">Nuevo Producto</Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}
