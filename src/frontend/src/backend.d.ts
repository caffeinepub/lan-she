import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UserProfile {
    name: string;
    wishlist: BigUint64Array;
}
export interface Product {
    id: ProductId;
    reviews: Array<Review>;
    name: string;
    description: string;
    sizes: Array<string>;
    category: string;
    colors: Array<string>;
    price: number;
    dateAdded: bigint;
    images: Array<string>;
}
export type ProductId = bigint;
export interface Review {
    principal: Principal;
    reviewText: string;
    timestamp: bigint;
    rating: number;
}
export interface ProductFilter {
    categories?: Array<string>;
    sortDirection: SortDirection;
    sortBy?: SortBy;
    sizes?: Array<string>;
    colors?: Array<string>;
    priceMax?: number;
    priceMin?: number;
}
export enum SortBy {
    name = "name",
    price = "price",
    dateAdded = "dateAdded"
}
export enum SortDirection {
    descending = "descending",
    ascending = "ascending"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(product: Product): Promise<ProductId>;
    addReview(productId: ProductId, review: Review): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteProduct(productId: ProductId): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFilteredProducts(filter: ProductFilter): Promise<Array<Product>>;
    getProductById(productId: ProductId): Promise<Product | null>;
    getReviews(productId: ProductId): Promise<Array<Review>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getWishlist(): Promise<BigUint64Array | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    toggleWishlist(productId: ProductId): Promise<void>;
    updateProduct(productId: ProductId, updatedProduct: Product): Promise<void>;
}
