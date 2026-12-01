import axios from "axios";

const apiClient = axios.create({
    baseURL: 'https://jsonplaceholder.typicode.com/',
    headers: {
        'Content-Type': 'application/json'
    }
});

/*
    GET ALL DATA
*/ 
export const getAll = async () => {
    try {
        const response = await apiClient.get('/posts');
        console.log(response.data);
        
        return response.data;

    } catch (error) {
        console.error("Error fetching all data:", error);

        throw error;
    }
}

/*
    GET DATA BY ID
*/ 
export const getByID = async (id) => {
    try {
        const response = await apiClient.get(`/posts/${id}`);

        return response.data;

    } catch (error) {
        console.error(`Error fetching data with ID ${id}:`, error);

        throw error;
    }
}

/*
    CREATE DATA
*/ 
export const create = async (data) => {
    try {
        const response = await apiClient.post('/posts', data);

        return response.data;

    } catch (error) {
        console.error("Error creating data:", error);

        throw error;
    }
}