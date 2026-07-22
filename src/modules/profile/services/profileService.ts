import api from '../../../services/axios'

export async function getProfile() {
  const response = await api.get('/api/profile')
  return response.data
}

export async function updateProfile(data: { name: string; surname: string; email: string; lang: string }) {
  const response = await api.put('/api/profile', data)
  return response.data
}
