import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
    timeout: 10000,
    headers: {
        "Content-Type": 'application/json'
    }
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken')

    if (token) {
        config.headers.Authorization = `Bearer ${token}`

    }

    return config
})

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            console.error(
                'API Error:',
                error.response.status,
                error.response.data
            )
        } else if (error.request) {
            console.error('Сервер не ответил:', error.message)
        } else {
            console.error('Ошибка запроса:', error.message)
        }

        return Promise.reject(error)
    }
)