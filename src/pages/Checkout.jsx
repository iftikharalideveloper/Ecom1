import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import '../css/checkout-invoice.css';
import useDocumentTitle from "../hooks/useDocumentTitle";

const Checkout = () => {
  useDocumentTitle('ECOM1 - Checkout')
  // Get cart, order setter, and clearCart function from context
  const { cart, setOrder, clearCart } = useCart();
  const navigate = useNavigate();

  // Form state for billing info
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: ""
  });

  // Store error messages for each field
  const [errors, setErrors] = useState({});

  // Regex for strong custom validation
  const regex = {
    name: /^[a-zA-Z\s]{3,60}$/,             // Only letters + spaces, length 3-60
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, // Standard email format
    phone: /^\+?[0-9]{10,15}$/,             // Numbers only, optional +, 10-15 digits
    city: /^[a-zA-Z\s]{2,50}$/,             // Only letters + spaces, length 2-50
    address: /^.{15,300}$/                  // Any characters, 15-300 length
  };

  // Validate form using regex
  const validate = () => {
    let e = {};

    if (!regex.name.test(form.name)) e.name = "Enter valid full name";
    if (!regex.email.test(form.email)) e.email = "Enter valid email";
    if (!regex.phone.test(form.phone)) e.phone = "Enter valid phone number";
    if (!regex.city.test(form.city)) e.city = "Enter valid city";
    if (!regex.address.test(form.address)) e.address = "Address too short";

    // Save errors in state
    setErrors(e);

    // Return true if no errors
    return Object.keys(e).length === 0;
  };

  // Calculate total price of cart
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Function called on Place Order
  const placeOrder = (e) => {
    e.preventDefault();

    // Stop if form is invalid
    if (!validate()) return;

    // Save order info to context
    setOrder({
      orderId: Math.floor(100000 + Math.random() * 900000), // Random order ID
      date: new Date().toLocaleString(),                    // Current date
      customer: form,
      items: cart,
      total
    });

    // Clear cart after order
    clearCart();

    // Navigate to invoice page
    navigate("/invoice");
  };

  // Show empty cart message if cart is empty
  if (cart.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h3>Your cart is empty</h3>
        <Link to="/products" className="btn btn-dark mt-3">
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mt-5 mb-5">
      <h2 className="mb-4 text-center fw-bold">Checkout</h2>

      <div className="row g-4">
        {/* Billing Form */}
        <div className="col-md-7">
          <div className="card shadow-sm p-4">
            <h4 className="mb-3">Billing Details</h4>

            <form onSubmit={placeOrder} noValidate>
              {/* Name Field */}
              <div className="form-floating mb-3">
                <input
                  className={`form-control ${errors.name ? "border-danger" : ""}`}
                  placeholder="Full Name"
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
                <label>Full Name</label>
                <div className="text-danger small">{errors.name}</div>
              </div>

              {/* Email Field */}
              <div className="form-floating mb-3">
                <input
                  className={`form-control ${errors.email ? "border-danger" : ""}`}
                  placeholder="Email"
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
                <label>Email Address</label>
                <div className="text-danger small">{errors.email}</div>
              </div>

              {/* Phone Field */}
              <div className="form-floating mb-3">
                <input
                  className={`form-control ${errors.phone ? "border-danger" : ""}`}
                  placeholder="Phone"
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
                <label>Phone Number</label>
                <div className="text-danger small">{errors.phone}</div>
              </div>

              {/* City Field */}
              <div className="form-floating mb-3">
                <input
                  className={`form-control ${errors.city ? "border-danger" : ""}`}
                  placeholder="City"
                  onChange={e => setForm({ ...form, city: e.target.value })}
                />
                <label>City</label>
                <div className="text-danger small">{errors.city}</div>
              </div>

              {/* Address Field */}
              <div className="form-floating mb-3">
                <textarea
                  className={`form-control ${errors.address ? "border-danger" : ""}`}
                  style={{ height: 120 }}
                  placeholder="Address"
                  onChange={e => setForm({ ...form, address: e.target.value })}
                />
                <label>Shipping Address</label>
                <div className="text-danger small">{errors.address}</div>
              </div>

              {/* Buttons */}
              <div className="d-flex justify-content-between">
                <Link to="/cart" className="btn btn-outline-dark fw-bold">
                  ← Back to Cart
                </Link>
                <button className="btn btn-success fw-bold">Place Order</button>
              </div>
            </form>
          </div>
        </div>

        {/* Order Summary */}
        <div className="col-md-5">
          <div className="card shadow-sm p-4">
            <h4 className="mb-3">Order Summary</h4>

            {cart.map(item => (
              <div
                key={item.id}
                className="d-flex justify-content-between border-bottom py-2"
              >
                <div>
                  <strong>{item.title}</strong>
                  <br />
                  <small>Qty: {item.quantity}</small>
                </div>
                <strong>$ {item.price * item.quantity}</strong>
              </div>
            ))}

            <hr />

            <div className="d-flex justify-content-between fs-5 fw-bold">
              <span>Total</span>
              <span>$ {total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
