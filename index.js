import { fetchProductCatalog, fetchProductReviews, fetchSalesReport, NetworkError, DataError } from "./apiSimulator.js";
const handleApiCalls = () => {
    fetchProductCatalog()
        .then((products) => {
        console.log('catalog: ', products);
        return fetchProductReviews(products[0].id);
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
};
handleApiCalls();
//# sourceMappingURL=index.js.map