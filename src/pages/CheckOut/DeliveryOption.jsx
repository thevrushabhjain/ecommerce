import { useId, useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";

export function DeliveryOption({ option, cartItem, loadCart }) {
  const inputId = useId();
  const [savingDeliveryOption, setSavingDeliveryOption] = useState(false);
  const [deliveryError, setDeliveryError] = useState("");
  const priceString = option.priceCents > 0
    ? `${formatMoney(option.priceCents)} - Shipping`
    : "FREE Shipping";

  async function updateDeliveryOption() {
    setSavingDeliveryOption(true);
    setDeliveryError("");

    try {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        deliveryOptionId: option.id,
      });
      await loadCart();
    } catch {
      setDeliveryError("Could not update the delivery option. Please try again.");
    } finally {
      setSavingDeliveryOption(false);
    }
  }

  return (
    <div className="delivery-option">
      <input
        id={inputId}
        type="radio"
        checked={option.id === cartItem.deliveryOptionId}
        disabled={savingDeliveryOption}
        onChange={updateDeliveryOption}
        className="delivery-option-input"
        name={`delivery-option-${cartItem.productId}`}
      />
      <div>
        <label htmlFor={inputId} className="delivery-option-label">
          <span className="delivery-option-date">
            {dayjs(option.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
          </span>
          <span className="delivery-option-price">{priceString}</span>
        </label>
        {deliveryError && <p role="alert">{deliveryError}</p>}
      </div>
    </div>
  );
}
