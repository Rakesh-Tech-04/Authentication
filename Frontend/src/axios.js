import axios from "axios";
import { getAccesstoken, setAccesstoken } from "./token";

export const api = axios.create({
    baseURL: "http://localhost:3000/api/auth",
    withCredentials: true
})

api.interceptors.request.use((config) => {
    if (config.url !== 'refreshToken') {
        let token = getAccesstoken()
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
    }
    return config
})

api.interceptors.response.use((response) => response, async (error) => {
    let config = error.config
    let response = error.response
    if (response?.status === 403 && !config._retry) {
        config._retry = true
        try {
            let { data } = await axios.get('http://localhost:3000/api/auth/refreshToken', { withCredentials: true })
            setAccesstoken(data.accesstoken)
            // config.headers.Authorization = `Bearer ${data.accesstoken}`
            return api(config)
        } catch (error) {
            // setAccesstoken(null)
            window.location.href = '/auth'
            return Promise.reject(error)
        }

    }
    else {
        return Promise.reject(error)
    }
})