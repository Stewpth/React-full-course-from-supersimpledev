export type CartType = {
  cart: {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
  }[];
};

export type ProductType = {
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
};
