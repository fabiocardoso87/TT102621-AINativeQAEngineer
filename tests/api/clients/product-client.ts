import { BaseAPIClient } from './base-client';
import { AxiosResponse } from 'axios';

/**
 * Product Response
 */
export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  quantity?: number;
  image_url?: string;
  category?: string;
  rating?: number;
}

/**
 * Products List Response
 */
export interface ProductsListResponse {
  products: Product[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Product API Client
 * Handles product-related API calls
 */
export class ProductClient extends BaseAPIClient {
  constructor() {
    super();
  }

  /**
   * Get all products
   */
  async getProducts(): Promise<AxiosResponse<ProductsListResponse>> {
    return this.get<ProductsListResponse>('/productsList');
  }

  /**
   * Get product by ID
   */
  async getProductById(productId: number): Promise<AxiosResponse<Product>> {
    return this.get<Product>(`/product/${productId}`);
  }

  /**
   * Search products
   */
  async searchProducts(query: string): Promise<AxiosResponse<any>> {
    return this.post('/searchProduct', { search_product: query });
  }

  /**
   * Get products by category
   */
  async getProductsByCategory(categoryId: string): Promise<AxiosResponse<ProductsListResponse>> {
    return this.get<ProductsListResponse>(`/productsByCategory/${categoryId}`);
  }
}
