import "./CheckOut.css";
import { DeliveryDate } from "./DeliveryDate";
import { DeliveryOption } from "./DeliveryOption";
import { CartItemDetails } from "./CartItemDetails";

export function OrderSummary({
  cart,
  deliveryError,
  deliveryOptions,
  loadCart,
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
                <CartItemDetails cartItem={cartItem} loadCart={loadCart}/>

                <div className="delivery-options">
                  <div className="delivery-options-title">
                    Choose a delivery option:
                  </div>
                  {deliveryOptions.map((option) => (
                    <DeliveryOption
                      key={option.id}
                      option={option}
                      cartItem={cartItem}
                      loadCart={loadCart}
                    />
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}