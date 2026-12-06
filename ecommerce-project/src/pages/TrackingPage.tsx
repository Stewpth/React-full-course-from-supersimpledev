import axios from "axios";
import dayjs from "dayjs";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import Header from "../components/Header";
import PageNotFound from "./PageNotFound";
import "./TrackingPage.css";
import type {
  CartType,
  TrackOrderType,
  OrdersProductType,
} from "../types/types";

interface TrackingPageProps {
  cart: CartType["cart"];
}

export default function TrackingPage({ cart }: TrackingPageProps) {
  const { orderId, productId } = useParams();
  const [order, setOrder] = useState<TrackOrderType | null>(null);

  // Every orderId change, the useEffect will triggered to make
  // the track package interactive.
  useEffect(() => {
    const fetchOrders = async () => {
      const response = await axios.get(
        `/api/orders/${orderId}?expand=products`,
      );
      setOrder(response.data);
    };

    fetchOrders();
  }, [orderId]);

  if (!order) {
    return;
  }

  const trackedProduct: OrdersProductType | undefined = order.products.find(
    (product) => {
      return product.productId === productId;
    },
  );

  // I just added this feature to handle the errors.

  // some users just trying to access the track page using URL so i add this
  // incase of the product didnt match to the URL.
  if (!trackedProduct) {
    return <PageNotFound cart={cart} />;
  }

  const totalDeliveryTimeMs =
    trackedProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  let deliveryProgress = (timePassedMs / totalDeliveryTimeMs) * 100;

  if (deliveryProgress > 100) {
    deliveryProgress = 100;
  }

  const isPreparing = deliveryProgress < 33;
  const isShipped = deliveryProgress >= 33 && deliveryProgress < 100;
  const isDelivered = deliveryProgress >= 100;

  return (
    <>
      <title>Tracking</title>
      <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />

      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            {`${
              deliveryProgress >= 100
                ? `Delivered on ${dayjs(
                    trackedProduct.estimatedDeliveryTimeMs,
                  ).format("dddd, MMMM D")}`
                : `Arriving on ${dayjs(
                    trackedProduct.estimatedDeliveryTimeMs,
                  ).format("dddd, MMMM D")}`
            }`}
          </div>

          <div className="product-info">{trackedProduct.product.name}</div>

          <div className="product-info">
            Quantity: {trackedProduct.quantity}
          </div>

          <img className="product-image" src={trackedProduct.product.image} />

          <div className="progress-labels-container">
            <div
              className={`progress-label ${isPreparing ? "current-status" : ""}`}
            >
              Preparing
            </div>
            <div
              className={`progress-label ${isShipped ? "current-status" : ""}`}
            >
              Shipped
            </div>
            <div
              className={`progress-label ${isDelivered ? "current-status" : ""}`}
            >
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${deliveryProgress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </>
  );
}
