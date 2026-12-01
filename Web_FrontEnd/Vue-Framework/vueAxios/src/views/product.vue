<template>
    <div>
        <h2>Create Product</h2>

        <form @submit.prevent="handleCreateProduct">

            <!-- Product Name -->
            <input
                type="text"
                placeholder="Product Name"
                v-model="formData.product_name"
                required
            >
            <br><br>

            <!-- Description -->
            <textarea
                placeholder="Description"
                v-model="formData.description"
            ></textarea>
            <br><br>

            <!-- Price -->
            <input
                type="number"
                placeholder="Price"
                v-model="formData.price"
                required
            >
            <br><br>

            <!-- Quantity -->
            <input
                type="number"
                placeholder="Quantity"
                v-model="formData.quantity"
                required
            >
            <br><br>

            <!-- Barcode -->
            <input
                type="text"
                placeholder="Barcode"
                v-model="formData.barcode"
            >
            <br><br>

            <!-- Category -->
            <select
                v-model="formData.category_id"
                required
            >
                <option value="">
                    Select Category
                </option>

                <option
                    v-for="category in categories"
                    :key="category.id"
                    :value="category.id"
                >
                    {{ category.name }}
                </option>
            </select>

            <br><br>

            <button type="submit">
                Create Product
            </button>

        </form>
    </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import apiClient from "../services/mini";

// Categories
const categories = ref([]);

// Product Form
const formData = ref({
    product_name: "",
    description: "",
    price: 0,
    quantity: 0,
    barcode: "",
    category_id: ""
});

// Get Categories
// const getCategories = async () => {
//     try {

//         const response = await apiClient.get("/categories");

//         // Adjust according to your API response structure
//         categories.value = response.data.data  response.data;

//     } catch (error) {

//         console.error("Get Categories Error:", error);

//     }
// };

// Create Product
const handleCreateProduct = async () => {
    try {

        const response = await apiClient.post(
            "/products",
            formData.value
        );

        console.log(
            "Product Created:",
            response.data
        );

        alert("Product created successfully!");

        // Reset Form
        formData.value = {
            product_name: "",
            description: "",
            price: 0,
            quantity: 0,
            barcode: "",
            category_id: ""
        };

    } catch (error) {

        console.error(
            "Create Product Error:",
            error.response?.data.error
        );

    }
};

// Load Categories When Component Mounted
onMounted(() => {
    getCategories();
});
</script>
create products