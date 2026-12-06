import axios from "axios";
import { useState, useEffect } from "react";
import type {
  CartType,
  DeliveryOptionsType,
  PaymentSummaryType,
} from "../../types/types";
import type { LoadCartType } from "../../types/functions";
import CheckoutHeader from "./CheckoutHeader";
import OrderSummary from "./OrderSummary";
import PaymentSummary from "./PaymentSummary";
import "./CheckoutPage.css";

interface CheckoutPageProps {
  cart: CartType["cart"];
  loadCart: LoadCartType;
}

export default function CheckoutPage({ cart, loadCart }: CheckoutPageProps) {
  const [deliveryOptions, setDeliveryOptions] = useState<
    DeliveryOptionsType["deliveryOptions"]
  >([]);
  const [paymentSummary, setPaymentSummary] =
    useState<PaymentSummaryType | null>(null);

  useEffect(() => {
    const fetchCheckoutData = async () => {
      // let response = await axios.get("/api/delivery-options?expand=estimatedDeliveryTime");
      const response = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime",
      );
      setDeliveryOptions(response.data);

      // We already fetched it in PaymentSummary component.
      // response = await axios.get("/api/payment-summary");
      // setPaymentSummary(response.data);
    };

    fetchCheckoutData();
  }, [cart]);

  return (
    <>
      <title>Checkout</title>
      <link rel="icon" type="image/svg+xml" href="cart-favicon.png" />

      <CheckoutHeader cart={cart} />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary
            deliveryOptions={deliveryOptions}
            cart={cart}
            loadCart={loadCart}
          />

          <PaymentSummary
            paymentSummary={paymentSummary}
            setPaymentSummary={setPaymentSummary}
            loadCart={loadCart}
            cart={cart}
          />
        </div>
      </div>
    </>
  );
}
