import Stripe from "stripe";
import Order from "../models/Order.js";
const STRIPE_SECRET_KEY = "sk_test_51SLF6EBmxKczH0AGlTTaWvrQL3SkogIXMsIm0tMtQtAHECK6hU45VSfqF2MdZUArqKZV3nJL6Nre1jCB56I8MeGt00KpaMTg2y";
const stripe = new Stripe(STRIPE_SECRET_KEY);


export const createPaymentIntent = async (req, res) => {
    console.log("Payment api touched!", req.body);
  try {
    const { amount } = req.body;
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd",
    });
    console.log(paymentIntent.client_secret);
    
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// controllers/orderController.js
export const createOrder = async (req, res) => {
  try {
    const { name, email, address, phone, cart, totalAmount, paymentMethod } = req.body;
    const order = await Order.create({
      name,
      email,
      address,
      phone,
      cart,
      totalAmount,
      paymentMethod,
      status: "pending",
    });
    return res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



export const getAllOrders = async(req, res) => {
    try {
        const orders = await Order.find();
        return res.json({success: true, orders});
    } catch (error) {
        return res.json({success: false, message: "Server Error"});
    }
}
export const getUserOrders = async (req, res) => {
  // console.log("API hit from frontend 🚀");
  const { email } = req.body;

  try {
    const orders = await Order.find({ email }).sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


// PUT /api/order/update/:id
export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
