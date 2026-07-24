import api from '../../../services/axios'

export async function login(email: string, password: string) {
  const response = await api.post('/api/login', { email, password })
  return response.data
}

export async function register(data: { name: string; email: string; password: string }) {
  const response = await api.post('/api/register', data)
  return response.data
}

