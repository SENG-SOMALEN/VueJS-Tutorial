import apiClient from "./api";

export default {
    // Get all product
    getProduct() {
        return apiClient.get("v1/products?offset=0&limit=10");
    },
    // Get product by ID
    getProductById(id) {
        return apiClient.get(`v1/products/${id}`)
    }
}