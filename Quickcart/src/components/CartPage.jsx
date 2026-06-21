import React from "react";
import { Link } from "react-router-dom";
import "../styles/CartPage.css";

function CartPage({ cart, onUpdateQuantity, onRemoveItem }) {
  const calculateTotal = () => {
    return cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>Shopping Cart</h1>

        <div className="empty-cart-page">
          <p>Your cart is empty 🛒</p>

          <Link to="/" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-page-content">
        <div className="cart-items-list">
          {cart.map((item) => (
            <div key={item.id} className="cart-page-item">
              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button
                  onClick={() =>
                    onUpdateQuantity(
                      item.id,
                      item.quantity - 1
                    )
                  }
                >
                  -
                </button>

                <span style={{ margin: "0 10px" }}>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    onUpdateQuantity(
                      item.id,
                      item.quantity + 1
                    )
                  }
                >
                  +
                </button>

                <br />
                <br />

                <button
                  onClick={() =>
                    onRemoveItem(item.id)
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <h3>
            Total: ₹{calculateTotal().toFixed(2)}
          </h3>

          <button className="checkout-btn">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;