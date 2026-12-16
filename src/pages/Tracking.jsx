import { useEffect, useState } from "react";
import "./Tracking.css";
import { Header } from "../components/Header";
import { Link, useParams } from "react-router";
import axios from "axios";
import dayjs from "dayjs";

export function Tracking({ cart }) {
  const { orderId, productId } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get(
        `/api/orders/${orderId}?expand=products`,
      );
      setOrder(response.data);
    };

    fetchData();
  }, [orderId]);

  if (!order || order.id !== orderId) {
    return null;
  }

  const orderProduct = order.products.find(
    (item) => item.productId === productId,
  );
  const totalDeliveryTimeMs =
    orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;

  const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

  const deliveryPercent =
    totalDeliveryTimeMs === 0
      ? 100
      : Math.min((timePassedMs / totalDeliveryTimeMs) * 100, 100);

  const isPreparing = deliveryPercent < 33;
  const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
  const isDelivered = deliveryPercent === 100;
  return (
    <>
      <link rel="icon" type="image/png" href="/favicons/tracking-favicon.png" />

      <Header cart={cart} />

      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">
            Arriving on{" "}
            {dayjs(orderProduct.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
          </div>

          <div className="product-info">{orderProduct.product.name}</div>

          <div className="product-info">Quantity: {orderProduct.quantity}</div>

          <img
            className="product-image"
            src={`/${orderProduct.product.image}`}
            alt={orderProduct.product.name}
          />

          <div className="progress-labels-container">
            <div
              className={`progress-label${isPreparing ? " current-status" : ""}`}
            >
              Preparing
            </div>
            <div
              className={`progress-label${isShipped ? " current-status" : ""}`}
            >
              Shipped
            </div>
            <div
              className={`progress-label${isDelivered ? " current-status" : ""}`}
            >
              Delivered
            </div>
          </div>

          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${deliveryPercent}%` }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
