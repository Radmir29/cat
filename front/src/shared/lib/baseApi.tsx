import axios from "axios";
import userStore from "../../entities/Users/model/userStore";


const baseApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:3002",
    headers: {
        "Content-Type": "application/json"
    }
})



baseApi.interceptors.request.use(function (config) {

    const token = userStore.getAccessToken()

    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }

    return config;
}, function (error) {
    // Do something with the request error
    return Promise.reject(error);
});

export default baseApi

