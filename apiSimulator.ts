export interface Product {
    id: number;
    name: string;
    price: number;
}

export interface Review {
    id: number;
    content: string;
    rating: number;
}

export interface SalesReport {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}

export class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NETWORK ERROR";
  }
}

export class DataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DATA ERROR";
  }
}



export const fetchProductCatalog = (): Promise<Product[]> => {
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


export const fetchProductReviews = (id: number): Promise<Review[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            try {
                const reviews: Review[] = [
                    { id: 1, content: "good review", rating: 5 },
                    { id: 1, content: "bad review", rating: 1 },
                ];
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

export const fetchSalesReport = (): Promise<SalesReport> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const salesReport: SalesReport = { totalSales: 500, unitsSold: 5, averagePrice: 100 };
            if (Math.random() < 0.8) {
                resolve(salesReport);
            } else {
                reject("Failed to fetch sales report");
            }
        }, 1500);
    });
};
