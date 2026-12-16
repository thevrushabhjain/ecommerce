import { Fragment } from "react";
import { Link } from "react-router";
import dayjs from "dayjs";
import buyAgainIcon from "../../assets/images/icons/buy-again.png";
import axios from "axios";

export function OrderDetailsGrid({ order, products, loadCart }) {
  return (
    <div className="order-details-grid">
      {products.map((orderProduct) => {
        const addToCart = async () => {
          await axios.post("/api/cart-items", {
            productId: orderProduct.productId,
            quantity: orderProduct.quantity,
          });
          await loadCart();
        };

        return (
          <Fragment key={orderProduct.productId}>
            <div className="product-image-container">
              <img src={orderProduct.product.image} />
            </div>

            <div className="product-details">
              <div className="product-name">{orderProduct.product.name}</div>
              <div className="product-delivery-date">
                Arriving on:{" "}
                {dayjs(orderProduct.estimatedDeliveryTimeMs).format("MMMM D")}
              </div>
              <div className="product-quantity">
                Quantity: {orderProduct.quantity}
              </div>
              <button
                className="buy-again-button button-primary"
                onClick={addToCart}
              >
                <img className="buy-again-icon" src={buyAgainIcon} />
                <span className="buy-again-message">Add to Cart</span>
              </button>
            </div>

            <div className="product-actions">
              <Link to={`/tracking/${order.id}/${orderProduct.productId}`}>
                <button className="track-package-button button-secondary">
                  Track package
                </button>
              </Link>
            </div>
          </Fragment>
        );
      })}
    </div>
  );
}
