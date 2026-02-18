import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface BlogPost {
    id: string;
    title: string;
    body: string;
    slug: string;
    coverImage?: ExternalBlob;
    excerpt: string;
}
export interface SiteSettings {
    font: string;
    primaryColor: string;
    logo?: ExternalBlob;
    secondaryColor: string;
}
export interface Cart {
    total: bigint;
    items: Array<CartItem>;
}
export interface CartItem {
    productId: string;
    quantity: bigint;
}
export interface Order {
    id: string;
    customerName: string;
    total: bigint;
    customerAddress: string;
    items: Array<CartItem>;
}
export interface UserProfile {
    name: string;
    email?: string;
}
export interface Product {
    id: string;
    externalImageUrl?: string;
    inventory: bigint;
    name: string;
    slug: string;
    description: string;
    category: string;
    image?: ExternalBlob;
    price: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addToCart(productId: string, quantity: bigint): Promise<void>;
    adminChangePassword(oldPassword: string, newPassword: string): Promise<void>;
    adminLogin(password: string): Promise<string>;
    adminLogout(): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    checkout(customerName: string, customerAddress: string): Promise<string>;
    clearCart(): Promise<void>;
    createBlogPost(post: BlogPost): Promise<void>;
    createProduct(product: Product): Promise<void>;
    deleteBlogPost(postId: string): Promise<void>;
    deleteProduct(productId: string): Promise<void>;
    getAllBlogPosts(): Promise<Array<BlogPost>>;
    getAllOrders(): Promise<Array<Order>>;
    getAllProducts(): Promise<Array<Product>>;
    getBlogPost(postId: string): Promise<BlogPost>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<Cart>;
    getOrder(orderId: string): Promise<Order | null>;
    getProduct(productId: string): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    getSiteSettings(): Promise<SiteSettings | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    seedData(): Promise<void>;
    updateBlogPost(post: BlogPost): Promise<void>;
    updateProduct(product: Product): Promise<void>;
    updateSiteSettings(settings: SiteSettings): Promise<void>;
}
