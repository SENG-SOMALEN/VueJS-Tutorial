import axios from "axios";

const apiClient = axios.create({
    baseURL: 'https://g2-sun-11-mpos-back-gjyx.onrender.com/api/v1',
    headers: {
        'Content-Type': 'application/json'
    }
})

export default apiClient;

