import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";  // correct path
import useDocumentTitle from "../hooks/useDocumentTitle";

const Cart = () => {
  useDocumentTitle('ECOM1 - Cart')
  const { cart, increaseQty, decreaseQty, removeFromCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h3>Your cart is empty</h3>
        <Link to="/products" className="btn btn-dark mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Your Cart</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Product</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody>
          {cart.map(item => (
            <tr key={item.id}>
              <td>
                <img src={item.image} width="50" alt={item.title} /> {item.title}
              </td>
              <td>
                <button className="btn btn-sm btn-outline-dark me-2" onClick={() => decreaseQty(item.id)}>-</button>
                {item.quantity}
                <button className="btn btn-sm btn-outline-dark ms-2" onClick={() => increaseQty(item.id)}>+</button>
              </td>
              <td>$ {item.price * item.quantity}</td>
              <td>
                <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="text-end mt-3">
        <Link to="/checkout" className="btn btn-success fw-bold">Proceed to Checkout</Link>
      </div>
    </div>
  );
};

export default Cart;
