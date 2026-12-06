import axios from "axios";
import { useState, useEffect } from "react";

import type { CartType, OrdersType } from "../../types/types";
import type { LoadCartType } from "../../types/functions";

import Header from "../../components/Header";
import OrdersGrid from "./OrdersGrid";

import "./OrdersPage.css";

interface OrdersProps {
  cart: CartType["cart"];
  loadCart: LoadCartType;
}

export default function Orders({ cart, loadCart }: OrdersProps) {
  const [orders, setOrders] = useState<OrdersType["orders"][number][]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };

    fetchOrders();
  }, []);

  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} loadCart={loadCart} />
      </div>
    </>
  );
}
