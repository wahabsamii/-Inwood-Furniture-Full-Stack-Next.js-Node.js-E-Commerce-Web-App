import express from "express";
import { createOrder, createPaymentIntent, getAllOrders, getUserOrders, updateOrderStatus } from "../controllers/orderController.js";
import { requireSignIn } from "../middleware/authMiddleware.js";

const orderRoute = express.Router();

orderRoute.post('/payment/create-payment-intent', createPaymentIntent);
orderRoute.post('/create', createOrder);
orderRoute.get('/all',requireSignIn, getAllOrders);
orderRoute.post('/user',requireSignIn, getUserOrders);
orderRoute.put('/update/:id',requireSignIn, updateOrderStatus);


export default orderRoute;