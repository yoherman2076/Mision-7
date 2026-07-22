import api from '../../../services/axios'

export async function login(email: string, password: string) {
  const response = await api.post('/api/login', { email, password })
  return response.data
}

