// PRODUCTS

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

// CART

export type CartType = {
  cart: {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
    product: ProductType;
  }[];
};

export type CartItemType = CartType["cart"][number];

// CHECKOUT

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

// ORDERS

export type OrdersType = {
  orders: {
    id: string;
    orderTimeMs: number;
    totalCostCents: number;
    products: OrdersProductType[];
  }[];
};

export type OrdersProductType = {
  productId: string;
  quantity: number;
  estimatedDeliveryTimeMs: number;
  product: ProductType;
};

// TRACKING

export type TrackOrderType = {
  id: string;
  orderTimeMs: number;
  totalCostCents: number;
  products: OrdersProductType[];
};
