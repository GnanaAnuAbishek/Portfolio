import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

export async function fetchProjects() {
  const { data } = await api.get('/api/projects')
  return data
}

export async function sendContactMessage(payload) {
  const { data } = await api.post('/api/contact', payload)
  return data
}

export function getApiError(error) {
  return error.response?.data?.message || 'Unable to reach the server. Please try again later.'
}
