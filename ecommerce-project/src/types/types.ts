export type CartType = {
  cart: {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
    product: ProductType;
  }[];
};

export type CartItemType = CartType["cart"][number];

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

export type DeliveryOptionsType = {
  deliveryOptions: {
    id: string;
    deliveryDays: number;
    deliveryOptionType: string;
    priceCents: number;
    estimatedDeliveryTimeMs: number;
  }[];
};

export type PaymentSummaryType = {
  totalItems: number;
  productCostCents: number;
  shippingCostCents: number;
  totalCostBeforeTaxCents: number;
  taxCents: number;
  totalCostCents: number;
};
