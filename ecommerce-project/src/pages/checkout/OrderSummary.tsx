import DeliveryOptions from "./DeliveryOptions";
import CartItemDetails from "./CartItemDetails";
import DeliveryDate from "./DeliveryDate";

import type { CartType } from "../../types/types";
import type { LoadCartType } from "../../types/functions";
import type { DeliveryOptionsType } from "../../types/types";

interface OrderSummaryProps {
  deliveryOptions: DeliveryOptionsType["deliveryOptions"];
  cart: CartType["cart"];
  loadCart: LoadCartType;
}

export default function OrderSummary({
  deliveryOptions,
  cart,
  loadCart,
}: OrderSummaryProps) {
  return (
    <div className="order-summary">
      {deliveryOptions.length > 0 &&
        cart.map((cartItem) => {
          const selectedDeliveryOptions = deliveryOptions.find(
            (deliveryOption) => {
              return deliveryOption.id === cartItem.deliveryOptionId;
            },
          );

          return (
            <div
              key={cartItem.productId}
              className="cart-item-container"
              data-testid="cart-item-container"
            >
              <DeliveryDate selectedDeliveryOptions={selectedDeliveryOptions} />

              <div className="cart-item-details-grid">
                <CartItemDetails cartItem={cartItem} loadCart={loadCart} />

                <DeliveryOptions
                  deliveryOptions={deliveryOptions}
                  cartItem={cartItem}
                  loadCart={loadCart}
                />
              </div>
            </div>
          );
        })}
    </div>
  );
}
