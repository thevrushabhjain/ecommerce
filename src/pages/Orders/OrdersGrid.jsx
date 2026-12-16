import { OrderHeader } from "./OrderHeader";
import { OrderDetailsGrid } from "./OrderDetailsGrid";

export function OrdersGrid({ orders, loadCart }) {
  return (
    <div className="orders-grid">
      {orders.map((order) => (
        <div key={order.id} className="order-container">
          <OrderHeader order={order} />
          <OrderDetailsGrid order={order} products={order.products} loadCart={loadCart} />
        </div>
      ))}
    </div>
  );
}
