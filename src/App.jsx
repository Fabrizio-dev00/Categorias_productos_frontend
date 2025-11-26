import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/NavBar";
import Categorias from "./pages/Categorias";
import CrearCategoria from "./pages/CrearCategoria";
import Productos from "./pages/Productos";
import CrearProducto from "./pages/CrearProducto";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Categorias />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/categorias/nuevo" element={<CrearCategoria />} />

        <Route path="/productos" element={<Productos />} />
        <Route path="/productos/nuevo" element={<CrearProducto />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
