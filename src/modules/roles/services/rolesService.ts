import api from '../../../services/axios'

export async function getRoles() {
  const response = await api.get('/api/roles')
  return response.data
}

export async function getRole(id: number) {
  const response = await api.get(`/api/roles/${id}`)
  return response.data
}

export async function createRole(data: { name: string; permissions?: number[] }) {
  const response = await api.post('/api/roles', data)
  return response.data
}

export async function updateRole(id: number, data: { name: string; permissions?: number[] }) {
  const response = await api.put(`/api/roles/${id}`, data)
  return response.data
}

export async function deleteRole(id: number) {
  const response = await api.delete(`/api/roles/${id}`)
  return response.data
}
