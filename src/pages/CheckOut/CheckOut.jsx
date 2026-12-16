import { useEffect, useState } from "react";
import axios from "axios";
import "./CheckOut.css";
import { CheckOutHeader } from "./CheckOutHeader";
import { OrderSummary } from "./OrderSummary";
import { PaymentSummary } from "./PaymentSummary";

export function CheckOut({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [savingDeliveryOption, setSavingDeliveryOption] = useState(false);
  const [deliveryError, setDeliveryError] = useState("");
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    const fetchDeliveryOptions = async () => {
      try {
        const response = await axios.get("/api/delivery-options?expand=estimatedDeliveryTime");
        setDeliveryOptions(response.data);
      } catch {
        setDeliveryError("Could not load delivery options.");
      }
    };

    const fetchPaymentSummary = async () => {
      const response = await axios.get("/api/payment-summary");
      setPaymentSummary(response.data);
    };

    fetchDeliveryOptions();
    fetchPaymentSummary();
  }, []);

  return (
    <>
      <link rel="icon" type="image/png" href="/favicons/cart-favicon.png" />
      <CheckOutHeader cart={cart} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary
            cart={cart}
            deliveryError={deliveryError}
            deliveryOptions={deliveryOptions}
            savingDeliveryOption={savingDeliveryOption}
            setSavingDeliveryOption={setSavingDeliveryOption}
            setDeliveryError={setDeliveryError}
            loadCart={loadCart}
          />

          <PaymentSummary paymentSummary={paymentSummary} />
        </div>
      </div>
    </>
  );
}
