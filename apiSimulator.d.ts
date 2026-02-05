interface Product {
    id: number;
    name: string;
    price: number;
}
interface Review {
    id: number;
    content: string;
    rating: number;
}
interface SalesReport {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}
declare class NetworkError extends Error {
    constructor(message: string);
}
declare class DataError extends Error {
    constructor(message: string);
}
declare const fetchProductCatalog: () => Promise<Product[]>;
declare const fetchProductReviews: (id: number) => Promise<Review[]>;
declare const fetchSalesReport: () => Promise<SalesReport>;
export { NetworkError, DataError, fetchProductCatalog, fetchProductReviews, fetchSalesReport };
export type { Product, Review, SalesReport };
//# sourceMappingURL=apiSimulator.d.ts.map