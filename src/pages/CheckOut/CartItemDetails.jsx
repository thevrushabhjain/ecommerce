import "./CheckOut.css";
import { formatMoney } from "../../utils/money";
import axios from "axios";
import { useState } from "react";
export function CartItemDetails({ cartItem, loadCart }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newQuantity, setNewQuantity] = useState(cartItem.quantity);

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  const updateCartItem = async () => {
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity: Number(newQuantity),
    });
    await loadCart();
    setIsEditing(false);
  };

  return (
    <>
      <img className="product-image" src={cartItem.product.image} />
      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents * cartItem.quantity)}
        </div>
        <div className="product-quantity">
          {isEditing ? (
            <>
              <input
                type="number"
                value={newQuantity}
                onChange={(event) => setNewQuantity(event.target.value)}
              />
              <button type="button" onClick={updateCartItem}>
                Save
              </button>
            </>
          ) : (
            <>
              <span>
                Quantity:{" "}
                <span className="quantity-label">{cartItem.quantity}</span>
              </span>{" "}
              <span
                className="update-quantity-link link-primary"
                onClick={() => {
                  setNewQuantity(cartItem.quantity);
                  setIsEditing(true);
                }}
              >
                Update
              </span>
            </>
          )}
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
    </>
  );
}
