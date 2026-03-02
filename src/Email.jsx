import React, { useState } from "react";
import emailjs from "emailjs-com";
import "bootstrap/dist/css/bootstrap.min.css";

function SendOrderEmail({ cartItems, totalAmount, tax, finalAmount, customerEmail }) {
  const [email, setEmail] = useState(customerEmail || "");

  const sendEmail = () => {
    if (!email) {
      alert("Please enter your email.");
      return;
    }

    const templateParams = {
      orders: cartItems.map(item => ({
        name: item.name,
        units: item.quantity,
        price: item.price.toFixed(2),
        image_url: item.img // Must be a public URL
      })),
      order_id: Date.now(), // simple order id
      email: email,
      cost: {
        shipping: 0.00, // replace with actual shipping if needed
        tax: tax.toFixed(2),
        total: finalAmount.toFixed(2)
      }
    };

    emailjs
      .send(
        "service_vh7qb15",   // Your EmailJS service ID
        "template_xeopud8",  // Your EmailJS template ID
        templateParams,
        "3a_Su1aV_5-2IaGtF"  // Your EmailJS public key
      )
      .then(
        response => {
          alert("Email sent successfully!");
          console.log("EmailJS Response:", response.status, response.text);
        },
        error => {
          console.error("EmailJS Error:", error);
          alert("Failed to send email. Check console for details.");
        }
      );
  };

  return (
    <div className="mt-4" style={{ maxWidth: "400px" }}>
      <label htmlFor="emailInput" className="form-label fw-bold fs-4">
        Enter your email to receive the order details:
      </label>
      <input
        type="email"
        id="emailInput"
        className="form-control mb-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button className="btn btn-primary" onClick={sendEmail}>
        Send Order Email
      </button>
    </div>
  );
}

export default SendOrderEmail;
