import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  placeOrder,
  getAllOrders,
} from "./Store";
import CouponApply from "./CouponApply";
import SendOrderEmail from "./Email";
import "bootstrap/dist/css/bootstrap.min.css";
import { QRCodeCanvas } from "qrcode.react";
import "./Cart.css";
import Swal from "sweetalert2";

function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items || []);
  const coupon = useSelector((state) => state.coupon);
  const orders = useSelector((state) => state.orders.orders || []);
  const [customerEmail, setCustomerEmail] = useState("");
  const [quickDiscountMsg, setQuickDiscountMsg] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [showOrderHistory, setShowOrderHistory] = useState(false);

  // ================= PRICE CALCULATIONS (FIXED ONLY) ================= 
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const quickDiscountPercent = coupon.quickDiscount || 0;
  const couponDiscountPercent = coupon.couponDiscount || 0;
  const quickDiscountAmount = (totalAmount * quickDiscountPercent) / 100;
  const couponDiscountAmount = (totalAmount * couponDiscountPercent) / 100;
  const totalDiscount = quickDiscountAmount + couponDiscountAmount;
  const discountedTotal = totalAmount - totalDiscount;
  const gst = discountedTotal * 0.18;
  const finalAmount = discountedTotal + gst;

  // ======================== QR CODE ========================================= 
  const upiID = "8767957718@ibl";
  const payerName = "Foody Moody";
  const upilink = `upi://pay?pa=${upiID}&pn=${payerName}&am=${finalAmount.toFixed(
    2
  )}&cu=INR`;

  // ================= QUICK DISCOUNT DISPATCH (FIXED ONLY) ================= 
  const applyQuickDiscount = (discount) => {
    dispatch({ type: "coupon/quickDiscount", payload: discount });
    setQuickDiscountMsg(`${discount}% discount applied!`);
  };

  // ================= CHECKOUT (FIXED ONLY) ================= 
  const handleCheckout = async () => {
    if (cart.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Cart is empty!",
        text: "Please add items to your cart before checkout.",
      });
      return;
    }

    // ✅ ADDED: get logged-in user from localStorage
    const user = JSON.parse(localStorage.getItem("user"));

    const orderData = {
      customerName: user?.username || "Customer Name",
      customerAddress: user?.address || "Customer Address",
      items: cart,
      totalPrice: finalAmount,
      date: new Date().toISOString(),
    };

    try {
      const resultAction = await dispatch(placeOrder(orderData));
      if (placeOrder.fulfilled.match(resultAction)) {
        Swal.fire({
          icon: "success",
          title: "Order Confirmed!",
          text: "Your order has been placed successfully.",
          timer: 2000,
          showConfirmButton: false,
        });
        await dispatch(getAllOrders());
        setShowOrderHistory(true);
      } else {
        Swal.fire({
          icon: "error",
          title: "Order Failed",
          text: resultAction.payload || "Something went wrong",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message || "Something went wrong",
      });
    }
  };

  // ========================================== // Order History 
  if (showOrderHistory) {
    return (
      <div className="cart-page-container mt-4">
        <h2 className="fw-bold mb-4">Order History</h2>
        {orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          orders
            .slice()
            .reverse()
            .map((order) => (
              <div key={order._id} className="order-card shadow-sm mb-3 p-3">
                <h5>Order ID: {order._id}</h5>
                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(order.date).toLocaleString()}
                </p>
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Qty</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.quantity}</td>
                        <td>₹{item.price}</td>
                        <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="text-end fw-bold">
                  Total Amount: ₹{order.totalPrice.toFixed(2)}
                </div>
              </div>
            ))
        )}
      </div>
    );
  }

  // ================= MAIN UI (UNCHANGED) ================= 
  return (
    <div className="cart-page-container mt-4">
      <h2 className="fw-bold mb-4">Cart</h2>
      <div className="row">
        <div className="col-md-8">
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="cart-item-card shadow-sm">
                  <img src={item.img} alt={item.name} />
                  <div className="flex-grow-1">
                    <h5 className="fw-bold">{item.name}</h5>
                    <p className="text-muted">{item.desc}</p>
                    <p>Price: ₹{item.price}</p>
                    <div className="d-flex align-items-center mb-2">
                      <button
                        className="btn btn-secondary qty-btn"
                        onClick={() => dispatch(decrementQuantity(item.id))}
                      >
                        -
                      </button>
                      <span className="mx-3">{item.quantity}</span>
                      <button
                        className="btn btn-secondary qty-btn"
                        onClick={() => dispatch(incrementQuantity(item.id))}
                      >
                        +
                      </button>
                    </div>
                    <p className="fw-bold">Total: ₹{item.price * item.quantity}</p>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <div className="discount-buttons">
                <h5 className="fw-bold mt-3">Apply Quick Discount:</h5>
                <button onClick={() => applyQuickDiscount(10)}>10% Off</button>
                <button onClick={() => applyQuickDiscount(20)}>20% Off</button>
                <button onClick={() => applyQuickDiscount(50)}>50% Off</button>
                {quickDiscountMsg && (
                  <p className="discount-message">
                    Quick Discount Applied: {quickDiscountPercent}%
                  </p>
                )}
              </div>

              <CouponApply />
              {coupon.applied && coupon.code && coupon.message && (
                <p className="text-success">{coupon.message}</p>
              )}
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="col-md-4">
            <div className="order-summary-box">
              <h4 className="fw-bold">Order Summary</h4>
              <div className="summary-line">
                <span>Total Amount:</span>
                <span>₹{totalAmount.toFixed(2)}</span>
              </div>
              {quickDiscountPercent > 0 && (
                <div className="summary-line text-success">
                  <span>Quick Discount ({quickDiscountPercent}%):</span>
                  <span>-₹{quickDiscountAmount.toFixed(2)}</span>
                </div>
              )}
              {couponDiscountPercent > 0 && (
                <div className="summary-line text-primary">
                  <span>Coupon Discount ({couponDiscountPercent}%):</span>
                  <span>-₹{couponDiscountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="summary-line">
                <span>GST (18%):</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>
              <hr />
              <div className="summary-total">
                <span>Final Amount:</span>
                <span>₹{finalAmount.toFixed(2)}</span>
              </div>

              <button className="btn btn-success w-100 mt-3" onClick={handleCheckout}>
                Checkout
              </button>

              <SendOrderEmail
                cartItems={cart}
                totalAmount={totalAmount}
                tax={gst}
                finalAmount={finalAmount}
                customerEmail={customerEmail}
              />

              <div className="mt-3 text-center">
                <button className="btn btn-success w-100" onClick={() => setShowQR(true)}>
                  Pay Now (QR Code)
                </button>
                {showQR && (
                  <div className="mt-3">
                    <h5>Final Amount: ₹{finalAmount.toFixed(2)}</h5>
                    <QRCodeCanvas value={upilink} size={200} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;