export const fetchProductCatalog = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                if (Math.random() < 0.8) {
                    resolve([
                        { id: 1, name: "iphone", price: 1200 },
                        { id: 2, name: "Samsung Galaxy S67", price: 267 },
                    ]);
                } else {
                    throw new Error("Generic error message");
                }
            } catch (e) {
                reject(e);
            }
        }, 1500);
    });
};


export const fetchProductReviews = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const reviews = [
                    { id: 1, content: "good review", rating: 5 },
                    { id: 1, content: "bad review", rating: 1 },
                ];
                const currentId = reviews[0].id;
                if (Math.random() < 0.8) {
                    resolve(reviews);
                } else {
                    throw new Error("Generic error message");
                }
            } catch (e) {
                reject(e);
            }
        }, 1500);
    });
};

export const fetchSalesReport = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const salesReport = { totalSales: 500, unitsSold: 5, averagePrice: 100 };
            if (Math.random() < 0.8) {
                resolve(salesReport);
            } else {
                reject("Failed to fetch sales report");
            }
        }, 1000);
    });
};
