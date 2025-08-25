// src/services/authService.js
import api from './api'; // tu instancia Axios o fetch wrapper

/**
 * Llama al endpoint de logout y devuelve la respuesta.
 */
export async function logoutRequest() {
  const resp = await api.post('/logout');
  return resp.data;
}
