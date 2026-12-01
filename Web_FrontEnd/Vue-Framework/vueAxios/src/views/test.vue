<script setup>
import { reactive } from "vue";
import axios from "axios";

const Modal = reactive({
  product: {
    category_id: 1,
    name: "",
    description: "",
    price: "",
    image: null,
  },
});

const handleImage = (event) => {
  const file = event.target.files[0];

  if (file) {
    Modal.product.image = file;
  }
};

const createproduct = async () => {
  try {
    const formData = new FormData();

    formData.append("category_id", Modal.product.category_id);
    formData.append("name", Modal.product.name);
    formData.append("description", Modal.product.description);
    formData.append("price", Modal.product.price);

    if (Modal.product.image) {
      formData.append("image", Modal.product.image);
    }

    console.log("Sending Data:");
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    const response = await axios.post(
      "https://g2-sun-11-mpos-back-gjyx.onrender.com/api/v1/products",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    console.log(response.data);

    alert("Create Product Success ✅");

    Modal.product.category_id = "";
    Modal.product.name = "";
    Modal.product.description = "";
    Modal.product.price = "";
    Modal.product.image = null;

  } catch (error) {
    console.error(error);

    if (error.response) {
      console.log(error.response.data);

      alert(
        error.response.data.message ||
        JSON.stringify(error.response.data.errors)
      );
    } else {
      alert("Network Error ⚠️");
    }
  }
};
</script>