import axios from "axios";
import type { Product } from "../types/product";

const API_URL = "https://fakestoreapi.com";

export const getProducts = async (): Promise<Product[]> => {
  const res = await axios.get<Product[]>(`${API_URL}/products`);
  return res.data;
};

export const getCategories = async (): Promise<string[]> => {
  const res = await axios.get<string[]>(`${API_URL}/products/categories`);
  return res.data;
};
