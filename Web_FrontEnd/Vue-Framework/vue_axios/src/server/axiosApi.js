import axios from "axios";

// base url api
const baseURL = "https://api.escuelajs.co/api/v1/products";

export const getData = async () => {
    try {
        const response = await axios.get(baseURL);
        console.log(response.data);
        return response.data;

    } catch (error) {
        console.log("Error status: ", error);
        throw error;
    }
};

