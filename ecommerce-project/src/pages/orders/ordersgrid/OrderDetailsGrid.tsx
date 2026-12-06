import axios from "axios";
import dayjs from "dayjs";
import { Fragment } from "react";
import { Link } from "react-router";
import BuyAgainIcon from "../../../assets/images/icons/buy-again.png";
import type { LoadCartType } from "../../../types/functions";
import type { OrdersType } from "../../../types/types";

interface OrderDetailsGridProps {
  order: OrdersType["orders"][number];
  loadCart: LoadCartType;
}

export default function OrderDetailsGrid({
  order,
  loadCart,
}: OrderDetailsGridProps) {
  return (
    <div className="order-details-grid">
      {order.products.map((product) => {
        const addToCart = async () => {
          await axios.post("/api/cart-items", {
            productId: product.productId,
            quantity: 1,
          });
          await loadCart();
        };

        return (
          <Fragment key={product.productId}>
            <div className="product-image-container">
              <img
                src={product.product.image}
                data-testid="order-product-image"
              />
            </div>

            <div className="product-details">
              <div className="product-name" data-testid="order-product-name">
                {product.product.name}
              </div>
              <div
                className="product-delivery-date"
                data-testid="order-product-delivery-date"
              >
                Arriving on:{" "}
                {dayjs(product.estimatedDeliveryTimeMs).format("MMMM D")}
              </div>
              <div
                className="product-quantity"
                data-testid="order-product-quantity"
              >
                Quantity: {product.quantity}
              </div>
              <button
                className="buy-again-button button-primary"
                data-testid="buy-again-button"
                onClick={addToCart}
              >
                <img className="buy-again-icon" src={BuyAgainIcon} />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <Link to={`/tracking/${order.id}/${product.product.id}`}>
                <button
                  className="track-package-button button-secondary"
                  data-testid="track-package-button"
                >
                  Track package
                </button>
              </Link>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
