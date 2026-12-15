import { useEffect, useState } from "react";
import axios from "axios";
import "./CheckOut.css";
import { CheckOutHeader } from "./CheckOutHeader";
import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";
import { OrderSummary } from "./OrderSummary";
import { PaymentSummary } from "./PaymentSummary";

export function CheckOut({ cart, setCart }) {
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

  async function updateDeliveryOption(productId, deliveryOptionId) {
    setSavingDeliveryOption(true);
    setDeliveryError("");
    try {
      const { data } = await axios.put(`/api/cart-items/${productId}`, {
        deliveryOptionId,
      });
      setCart((items) =>
        items.map((item) =>
          item.productId === productId
            ? { ...item, deliveryOptionId: data.deliveryOptionId }
            : item,
        ),
      );
    } catch {
      setDeliveryError("Could not save the delivery option. Please try again.");
    } finally {
      setSavingDeliveryOption(false);
    }
  }

  return (
    <>
      <link rel="icon" type="image/png" href="/images/icons/cart-favicon.png" />
      <CheckOutHeader cart={cart} />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary
            cart={cart}
            deliveryError={deliveryError}
            deliveryOptions={deliveryOptions}
            savingDeliveryOption={savingDeliveryOption}
            updateDeliveryOption={updateDeliveryOption}
          />

          <PaymentSummary paymentSummary={paymentSummary} />
        </div>
      </div>
    </>
  );
}
