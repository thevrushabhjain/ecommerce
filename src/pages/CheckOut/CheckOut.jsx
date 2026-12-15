import { useEffect, useState } from "react";
import axios from "axios";
import "./CheckOut.css";
import { CheckOutHeader } from "./CheckOutHeader";
import { formatMoney } from "../../utils/money";
import dayjs from "dayjs";

export function CheckOut({ cart, setCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [savingDeliveryOption, setSavingDeliveryOption] = useState(false);
  const [deliveryError, setDeliveryError] = useState("");
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    axios
      .get("/api/delivery-options?expand=estimatedDeliveryTime")
      .then((response) => {
        setDeliveryOptions(response.data);
      })
      .catch(() => setDeliveryError("Could not load delivery options."));

    axios.get("/api/payment-summary").then((response) => {
      setPaymentSummary(response.data);
    });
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
      <CheckOutHeader />

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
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
                    <img
                      className="product-image"
                      src={cartItem.product.image}
                    />

                    <div className="cart-item-details">
                      <div className="product-name">
                        {cartItem.product.name}
                      </div>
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
                                updateDeliveryOption(
                                  cartItem.productId,
                                  option.id,
                                )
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

          <div className="payment-summary">
            <div className="payment-summary-title">Payment Summary</div>

            {paymentSummary && (
              <>
                <div className="payment-summary-row">
                  <div>Items ({paymentSummary.totalItems}):</div>
                  <div className="payment-summary-money">
                    {formatMoney(paymentSummary.productCostCents)}
                  </div>
                </div>

                <div className="payment-summary-row">
                  <div>Shipping &amp; handling:</div>
                  <div className="payment-summary-money">
                    {formatMoney(paymentSummary.shippingCostCents)}
                  </div>
                </div>

                <div className="payment-summary-row subtotal-row">
                  <div>Total before tax:</div>
                  <div className="payment-summary-money">
                    {formatMoney(paymentSummary.totalCostBeforeTaxCents)}
                  </div>
                </div>

                <div className="payment-summary-row">
                  <div>Estimated tax (10%):</div>
                  <div className="payment-summary-money">
                    {formatMoney(paymentSummary.taxCents)}
                  </div>
                </div>

                <div className="payment-summary-row total-row">
                  <div>Order total:</div>
                  <div className="payment-summary-money">
                    {formatMoney(paymentSummary.totalCostCents)}
                  </div>
                </div>

                <button className="place-order-button button-primary">
                  Place your order
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
