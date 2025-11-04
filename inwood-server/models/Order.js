import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    name: {type: String, required: true}, 
    email: {type: String, required: true},
    address: {type: String, required: true},
    phone: {type: Number, required: true},
    cart: {type: Array, required: true},
    totalAmount: {type: Number, required: true},
    paymentMethod: {type: String, required: true},
    status: {type: String, enum:["pending", "completed", "cancelled"], default: 'pending'}
}, {timestamps: true});

const Order = mongoose.model('Order', orderSchema);
export default Order;