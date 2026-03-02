import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllOrders } from "./Store";

function Order() {
  const dispatch = useDispatch();

  const { orders, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(getAllOrders());
  }, [dispatch]);

  return (
    <>
      <div className="container mt-4">

        {/* 🖤 Heading with 🔴 Red underline */}
        <div className="text-center mb-4">
          <h2
            style={{
              fontWeight: "800",
              color: "#000",
              letterSpacing: "1px",
            }}
          >
            Order History
          </h2>

          <div
            style={{
              width: "80px",
              height: "3px",
              background: "#e60023",
              margin: "8px auto",
              borderRadius: "6px",
            }}
          ></div>
        </div>

        {loading && <p>Loading orders...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {orders.length > 0 ? (
          orders.map((order, index) => {
            const totalAmount = order.items.reduce(
              (sum, item) => sum + item.price * item.quantity,
              0
            );

            return (
              <div key={index} className="card mb-3 p-3 shadow-sm">
                <h5>{order.customerName}</h5>
                <p>Address: {order.customerAddress}</p>
                <p>Date: {new Date(order.createdAt).toLocaleString()}</p>

                <table className="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Qty</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>{item.name}</td>
                        <td>₹{item.price}</td>
                        <td>{item.quantity}</td>
                        <td>₹{item.price * item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <strong>Order Total: ₹{totalAmount}</strong>
              </div>
            );
          })
        ) : (
          !loading && <p>No orders yet.</p>
        )}
      </div>
    </>
  );
}

export default Order;