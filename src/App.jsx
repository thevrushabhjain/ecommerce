import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import { HomePage } from "./pages/Home/HomePage";
import { Routes, Route } from "react-router";
import { CheckOut } from "./pages/CheckOut/CheckOut";
import { Orders } from "./pages/Orders/Orders";
import { Tracking } from "./pages/Tracking";
import { Page404 } from "./pages/Page404";

function App() {
  const [cart, setCart] = useState([]);
  const loadCart = async () => {
    const response = await axios.get(
      "http://localhost:3000/api/cart-items?expand=product",
    );
    setCart(response.data);
  };
  useEffect(() => {
    loadCart();
  }, []);
  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} loadCart={loadCart}/>}></Route>
        <Route
          path="checkout"
          element={<CheckOut cart={cart} loadCart={loadCart} />}
        ></Route>
        <Route path="orders" element={<Orders cart={cart} loadCart={loadCart} />}></Route>
        <Route
          path="tracking/:orderId/:productId"
          element={<Tracking cart={cart} />}
        ></Route>
        <Route path="*" element={<Page404 cart={cart} />} />
      </Routes>
    </>
  );
}

export default App;
