const baseURL = "https://api.escuelajs.co/api/v1/products?limit=10&offset=0"

export const getProducts = async () => {
    try{
         const response = await fetch(baseURL);

        const data = await response.json();

        console.log(data);

        return data;
    }
    catch(error) {
        console.log("Error status: ", error)
        return[];
    }
}