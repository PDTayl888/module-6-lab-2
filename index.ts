import { fetchProductCatalog, fetchProductReviews, fetchSalesReport, NetworkError, DataError, type Product, type Review, type SalesReport } from "./apiSimulator.js";

const handleApiCalls = (): void =>{
    fetchProductCatalog()
    .then((products) => {
        console.log('catalog: ', products);
        return fetchProductReviews(products[0]!.id);
    })
    .then((reviews) => {
        console.log("Reviews for first product:", reviews);
        return fetchSalesReport();
    })
    .then((report) => {
        console.log("Sales Report:", report);
    })
    .finally(() => {
        console.log("FINISHED");
    });
}

handleApiCalls();