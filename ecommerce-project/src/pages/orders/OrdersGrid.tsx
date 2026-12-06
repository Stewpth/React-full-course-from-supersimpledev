// import { Fragment } from "react";
// import { Link } from "react-router";

import type { LoadCartType } from "../../types/functions";

import OrderDetailsGrid from "./ordersgrid/OrderDetailsGrid";
import OrderHeader from "./ordersgrid/OrderHeader";
/* import BuyAgainIcon from "../../assets/images/icons/buy-again.png"; */
import type { OrdersType } from "../../types/types";

interface OrdersGridProps {
  orders: OrdersType["orders"];
  loadCart: LoadCartType;
}

export default function OrdersGrid({ orders, loadCart }: OrdersGridProps) {
  return (
    <div className="orders-grid">
      {orders.map((order) => {
        return (
          <div
            key={order.id}
            className="order-container"
            data-testid="order-container"
          >
            <OrderHeader order={order} />
            <OrderDetailsGrid order={order} loadCart={loadCart} />
          </div>
        );
      })}
    </div>
  );
}
