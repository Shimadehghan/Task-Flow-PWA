import axios from "axios";
import {env} from "@/shared/config";

export const http = axios.create({
    baseURL: env.apiUrl,
    timeout: 10_000,
    headers: {
        'Content-Type' : 'application/json',
    },
});

http.interceptors.request.use(config => {
    console.log(
        `[API] ${config.method?.toUpperCase()} ${config.url}`
    );
    return config
})


http.interceptors.response.use(
    response => response,
    error => {
        console.error('[API ERROR]' , error)
        return Promise.reject(error)
    }
)