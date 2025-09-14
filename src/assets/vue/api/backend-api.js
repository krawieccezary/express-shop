import axios from 'axios'
import { BACKEND_API_URL } from '../constants/backend'

const BASE_URL = `${BACKEND_API_URL}/api`

const backendApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  }
})

backendApi.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err)
)

export {
  backendApi
}