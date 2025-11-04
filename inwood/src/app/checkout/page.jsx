"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import axios from "axios";
import { toast } from "react-toastify";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import Header from "@/components/Header";
import { BACKEND } from "../config";
import NewsletterAndFooter from "@/components/NewsletterAndFooter";
import { useAuth } from "@/context/AuthContext";

const STRIPE_PUBLISHABLE_KEY = "pk_test_51SLF6EBmxKczH0AGtJe48NzN4nJPTSWS9ZXvEWjs5UqIGHf6M980NxTWw962SembA3kC4UGtdULbA5tL4EAgh4gB00sEh70pGa";
const stripePromise = loadStripe(STRIPE_PUBLISHABLE_KEY);

/* ===============================
   Checkout Form (with Stripe logic)
=============================== */
function CheckoutForm({ cart, clearCart }) {
  const stripe = useStripe();
  const elements = useElements();
  const [auth] = useAuth();
  
  const [formData, setFormData] = useState({
    name: auth?.user?.name || "",
    email: auth?.user?.email || "",
    address: "",
    phone: "",
    paymentMethod: "cod",
  });
  const [loading, setLoading] = useState(false);

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  /* ===============================
     Handle Submit for Both Methods
  =============================== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 🟢 CASH ON DELIVERY
      if (formData.paymentMethod === "cod") {
        await axios.post(`${BACKEND}/api/order/create`, {
          ...formData,
          cart,
          totalAmount,
          paymentStatus: "Pending",
        });
        toast.success("Order placed successfully (Cash on Delivery)!");
        alert("Order placed successfully (Cash on Delivery)!")
        // clearCart();
      }

      // 💳 STRIPE PAYMENT
      if (formData.paymentMethod === "stripe") {
        const { data } = await axios.post(
          `${BACKEND}/api/order/payment/create-payment-intent`,
          { amount: totalAmount * 100 }
        );

        const clientSecret = data.clientSecret;
        const { error, paymentIntent } = await stripe.confirmCardPayment(
          clientSecret,
          {
            payment_method: {
              card: elements.getElement(CardElement),
              billing_details: {
                name: formData.name,
                email: formData.email,
              },
            },
          }
        );

        if (error) {
          toast.error(error.message);
          return;
        }

        if (paymentIntent.status === "succeeded") {
          await axios.post(`${BACKEND}/api/order/create`, {
            ...formData,
            cart,
            totalAmount,
            paymentStatus: "Paid",
          });
          alert("Payment successful!")
          toast.success("Payment successful!");
        //   clearCart();
        }
      }
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
      alert("Something went wrong. Please try again.")
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text">
      <input
        type="text"
        name="name"
        placeholder="Full Name"
        value={auth?.user?.name}
        onChange={handleChange}
        required
        className="w-full p-3 border rounded-md"
      />
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={auth?.user?.email}
        onChange={handleChange}
        required
        className="w-full p-3 border rounded-md"
      />
      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        required
        className="w-full p-3 border rounded-md"
      />
      <textarea
        name="address"
        placeholder="Delivery Address"
        value={formData.address}
        onChange={handleChange}
        required
        className="w-full p-3 border rounded-md"
      />

      {/* 🟤 Payment Options */}
      <div className="space-y-2">
        <h3 className="font-semibold text-gray-700 text">Payment Method</h3>
        <label className="flex items-center space-x-2 text">
          <input
            type="radio"
            name="paymentMethod"
            value="cod"
            checked={formData.paymentMethod === "cod"}
            onChange={handleChange}
          />
          <span>Cash on Delivery</span>
        </label>
        <label className="flex items-center space-x-2 text">
          <input
            type="radio"
            name="paymentMethod"
            value="stripe"
            checked={formData.paymentMethod === "stripe"}
            onChange={handleChange}
          />
          <span>Pay with Card (Stripe)</span>
        </label>
      </div>

      {/* 💳 Stripe Card Input */}
      {formData.paymentMethod === "stripe" && (
        <div className="mt-4">
          <CardElement className="p-3 border rounded-md mb-4" />
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading || !auth.user}
        title="Login First"
        className="w-full bg-gray-800 text-white py-3 rounded-md hover:bg-gray-700 transition text"
      >
        {loading
          ? "Processing..."
          : formData.paymentMethod === "cod"
          ? "Place Order"
          : "Pay Now"}
      </button>
    </form>
  );
}

/* ===============================
   MAIN PAGE WRAPPER
=============================== */
export default function CheckoutPage() {
  const { cart, clearCart } = useCart();

  return (
    <>
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* LEFT SIDE: Checkout Form */}
        <div className="bg-white p-8 rounded-xl shadow-md border">
          <h2 className="text-2xl font-bold mb-6 text">Checkout</h2>
          <Elements stripe={stripePromise}>
            <CheckoutForm cart={cart} clearCart={clearCart} />
          </Elements>
        </div>

        {/* RIGHT SIDE: Cart Summary */}
        <div className="bg-white p-8 rounded-xl shadow-md border">
          <h2 className="text-2xl font-bold mb-6 text">Your Cart</h2>
          {cart.length > 0 ? (
            <div className="space-y-4 text">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex justify-between border-b pb-3"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.image}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="font-semibold text">{item.name}</h3>
                      <p className="text-sm text-gray-500 text">
                        Quantity: {item.quantity || 1}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text">${item.price}</span>
                </div>
              ))}
              <div className="pt-4 border-t flex justify-between font-bold text-lg text">
                <span>Total:</span>
                <span>
                  $
                  {cart.reduce((acc, item) => acc + Number(item.price) * item.quantity, 0)}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-gray-500 text text-center">
              Your cart is empty.
            </p>
          )}
        </div>
      </div>
      <NewsletterAndFooter />
    </>
  );
}
