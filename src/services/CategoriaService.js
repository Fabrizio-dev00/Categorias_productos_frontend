import { API_GATEWAY } from "../utils/config";

export async function getCategorias() {
  const res = await fetch(`${API_GATEWAY}/categorias`);
  return res.json();
}

export async function crearCategoria(data) {
  const res = await fetch(`${API_GATEWAY}/categorias`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}
