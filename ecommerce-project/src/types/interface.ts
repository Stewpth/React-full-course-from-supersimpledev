export interface ProductsInterface {
  keywords: string[];
  id: string;
  name: string;
  image: string;
  rating: {
    stars: number;
    count: number;
  };
  priceCents: number;
  createdAt: string;
  updatedAt: string;
}
