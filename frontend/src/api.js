// Central API configuration.
//
// Set VITE_API_BASE at build time to point the frontend at a different backend.
// Defaults to the deployed Django REST API.
const rawBase =
  import.meta.env.VITE_API_BASE || 'https://dineora-backend-drui.onrender.com'

export const API_BASE = rawBase.replace(/\/+$/, '')

export function apiUrl(path) {
  return `${API_BASE}${path.startsWith('/') ? path : `/${path}`}`
}

export default API_BASE
