export type Product = {
  id: number;
  title: string;
  price: number;
  stock: number;
  description: string | null;
  image_url: string | null;
  category_id: number | null;
  is_active: boolean;
  category: string | null;
};

export type Category = {
  id: number;
  name: string;
};

export type ProductInput = {
  title: string;
  price: number;
  stock: number;
  description: string;
  image_url: string;
  category_id: number;
};
