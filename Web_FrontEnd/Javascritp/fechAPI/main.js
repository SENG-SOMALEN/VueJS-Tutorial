import { getData } from "./data/getData.js";

const renderEle = document.getElementById("content");

// function create card products list
const casrdProducts = (item) => {
    return `<div>
                    <img src="${item.image}" alt="">
                    <h1>${item.title}</h1>
                    <p>${item.description}</p>
            </div>`;
};

// function rander products list
const randerProducts = async () => {
    const product = await getData();

    product.forEach((item) => {
        renderEle.innerHTML += casrdProducts(item);
    });
};

randerProducts();
