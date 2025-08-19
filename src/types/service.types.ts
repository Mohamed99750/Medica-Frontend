export type Category = "Dentistry" | "Cardiology" | "Neurology";

export interface Service {
  id: number;
  title: string;
  description: string;
  price: number;
  providerId: number;
  category: Category;
  image: string;
}
