import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:8000/api/v1' })

export const getStats = () => api.get('/trips/stats').then(r => r.data)
export const getDaily = () => api.get('/trips/daily').then(r => r.data)
export const getHourly = () => api.get('/trips/hourly').then(r => r.data)
export const getByDow = () => api.get('/trips/by-day-of-week').then(r => r.data)
export const getLocations = () => api.get('/trips/locations').then(r => r.data)
export const getMetrics = () => api.get('/model/metrics').then(r => r.data)
export const getFeatureImportance = () => api.get('/model/feature-importance').then(r => r.data)
export const getModelComparison = () => api.get('/model/comparison').then(r => r.data)
export const getModelStatus = () => api.get('/model/status').then(r => r.data)
export const trainModels = () => api.post('/model/train').then(r => r.data)
export const predictFare = (data: {
  distance_km: number
  duration_minutes: number
  hour: number
  day_of_week: number
}) => api.post('/predict/fare', data).then(r => r.data)
