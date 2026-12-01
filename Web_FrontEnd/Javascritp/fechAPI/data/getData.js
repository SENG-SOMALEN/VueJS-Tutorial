// function get data from base api
const baseUrl = "https://fakestoreapi.com/products";
export const getData = async () => {
    try {
        const respone = await fetch(baseUrl);
        console.log(respone);

        if (!respone.ok) {
            throw new Error("Request failed", respone.status)
        }
        // conver json into array of object
        const data = await respone.json();
        console.log(data);
        return data;

    } catch (error) {
        console.log("error", error);
    }
};
