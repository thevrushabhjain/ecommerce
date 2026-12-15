import "./CheckOut.css";
import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";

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
          const selectedOption = deliveryOptions.find(
            (option) => option.id === cartItem.deliveryOptionId,
          );
          return (
            <div key={cartItem.id} className="cart-item-container">
              <div className="delivery-date">
                Delivery date:{" "}
                {selectedOption
                  ? dayjs(selectedOption.estimatedDeliveryTimeMs).format(
                      "dddd, MMMM D",
                    )
                  : "Unavailable"}
              </div>

              <div className="cart-item-details-grid">
                <img className="product-image" src={cartItem.product.image} />

                <div className="cart-item-details">
                  <div className="product-name">{cartItem.product.name}</div>
                  <div className="product-price">
                    {formatMoney(cartItem.product.priceCents)}
                  </div>
                  <div className="product-quantity">
                    <span>
                      Quantity:{" "}
                      <span className="quantity-label">
                        {cartItem.quantity}
                      </span>
                    </span>
                    <span className="update-quantity-link link-primary">
                      Update
                    </span>
                    <span className="delete-quantity-link link-primary">
                      Delete
                    </span>
                  </div>
                </div>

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