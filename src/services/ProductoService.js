import { API_GATEWAY } from "../utils/config";

export async function getProductos() {
  const res = await fetch(`${API_GATEWAY}/productos`);
  return res.json();
}

export async function crearProducto(data) {
  const res = await fetch(`${API_GATEWAY}/productos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}
