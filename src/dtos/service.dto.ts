import type { Category } from "../types/service.types";

export interface CreateServiceDto {
  title: string;
  description: string;
  price: number;
  category: Category;
  image?: string;
}

export interface UpdateServiceDto {
  id: number;
  title: string;
  description: string;
  price: number;
  category: Category;
  image?: string;
}
