class NetworkError extends Error {
    constructor(message) {
        super(message);
        this.name = "NETWORK ERROR";
    }
}
class DataError extends Error {
    constructor(message) {
        super(message);
        this.name = "DATA ERROR";
    }
}
const fetchProductCatalog = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                if (Math.random() < 0.8) {
                    resolve([
                        { id: 1, name: "iphone", price: 1200 },
                        { id: 2, name: "Samsung Galaxy S67", price: 267 },
                    ]);
                }
                else {
                    throw new Error("Generic error message");
                }
            }
            catch (e) {
                reject(e);
            }
        }, 1500);
    });
};
const fetchProductReviews = (id) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const reviews = [
                    { id: 1, content: "good review", rating: 5 },
                    { id: 1, content: "bad review", rating: 1 },
                ];
                if (Math.random() < 0.8) {
                    resolve(reviews);
                }
                else {
                    throw new Error("Generic error message");
                }
            }
            catch (e) {
                reject(e);
            }
        }, 1500);
    });
};
const fetchSalesReport = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const salesReport = { totalSales: 500, unitsSold: 5, averagePrice: 100 };
            if (Math.random() < 0.8) {
                resolve(salesReport);
            }
            else {
                reject("Failed to fetch sales report");
            }
        }, 1500);
    });
};
export { NetworkError, DataError, fetchProductCatalog, fetchProductReviews, fetchSalesReport };
//# sourceMappingURL=apiSimulator.js.map