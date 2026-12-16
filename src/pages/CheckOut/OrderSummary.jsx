import "./CheckOut.css";
import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";
import { DeliveryDate } from "./DeliveryDate";
import { CartItemDetails } from "./CartItemDetails";

export function OrderSummary({
  cart,
  deliveryError,
  deliveryOptions,
  savingDeliveryOption,
  updateDeliveryOption,
}) {
  return (
    <>
      <div className="order-summary">
        {deliveryError && <p role="alert">{deliveryError}</p>}
        {cart.map((cartItem) => {
          return (
            <div key={cartItem.id} className="cart-item-container">
              <DeliveryDate
                cartItem={cartItem}
                deliveryOptions={deliveryOptions}
              />

              <div className="cart-item-details-grid">
                <CartItemDetails cartItem={cartItem} />

                <div className="delivery-options">
                  <div className="delivery-options-title">
                    Choose a delivery option:
                  </div>
                  {deliveryOptions.map((option) => {
                    const priceString =
                      option.priceCents > 0
                        ? `${formatMoney(option.priceCents)} - Shipping`
                        : "FREE Shipping";
                    return (
                      <div key={option.id} className="delivery-option">
                        <input
                          type="radio"
                          checked={option.id === cartItem.deliveryOptionId}
                          disabled={savingDeliveryOption}
                          onChange={() =>
                            updateDeliveryOption(cartItem.productId, option.id)
                          }
                          className="delivery-option-input"
                          name={`delivery-option-${cartItem.productId}`}
                        />
                        <div>
                          <div className="delivery-option-date">
                            {dayjs(option.estimatedDeliveryTimeMs).format(
                              "dddd, MMMM D",
                            )}
                          </div>
                          <div className="delivery-option-price">
                            {priceString}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}