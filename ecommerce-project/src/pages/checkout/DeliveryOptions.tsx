import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money";
import type { LoadCartType } from "../../types/functions";
import type { CartItemType, DeliveryOptionsType } from "../../types/types";

interface DeliveryOptionsProps {
  deliveryOptions: DeliveryOptionsType["deliveryOptions"];
  cartItem: CartItemType;
  loadCart: LoadCartType;
}

export default function DeliveryOptions({
  deliveryOptions,
  cartItem,
  loadCart,
}: DeliveryOptionsProps) {
  return (
    <div className="delivery-options">
      <div className="delivery-options-title">Choose a delivery option:</div>

      {deliveryOptions.map((deliveryOption) => {
        let priceString = "FREE Shipping";

        if (deliveryOption.priceCents > 0) {
          priceString = `${formatMoney(deliveryOption.priceCents)} - Shipping`;
        }

        const updateDeliveryOption = async () => {
          await axios.put(`api/cart-items/${cartItem.productId}`, {
            deliveryOptionId: deliveryOption.id,
          });
          await loadCart();
        };

        return (
          <div
            key={deliveryOption.id}
            className="delivery-option"
            onClick={updateDeliveryOption}
          >
            <input
              type="radio"
              checked={deliveryOption.id === cartItem.deliveryOptionId}
              // if you add checked prop, you need handler to handle checked element
              // it is to make sure that the element will complete the action.
              // without handlers, it will become read only field.
              onChange={() => {}}
              className="delivery-option-input"
              name={`delivery-option-${cartItem.productId}`}
              data-testid="delivery-option-input"
            />
            <div>
              <div className="delivery-option-date">
                {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                  "dddd, MMMM D",
                )}
              </div>
              <div className="delivery-option-price">{priceString}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
