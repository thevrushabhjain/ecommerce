import { useEffect, useState } from "react";
import "./Orders.css";
import { OrdersGrid } from "./OrdersGrid";
import { Header } from "../../components/Header";
import axios from "axios";

export function Orders({ cart, loadCart }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get("/api/orders?expand=products");
      setOrders(response.data);
    };

    fetchData();
  }, []);
  return (
    <>
      <link
        rel="icon"
        type="image/png"
        href="/favicons/orders-favicon.png"
      />
      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} loadCart={loadCart}/>
      </div>
    </>
  );
}
