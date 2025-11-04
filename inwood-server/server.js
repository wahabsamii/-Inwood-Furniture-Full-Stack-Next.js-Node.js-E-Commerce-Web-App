import express from "express";
import mongoose from "mongoose";
import connectCloudinary from "./config/cloudinary.js";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import cors from "cors"
import dotenv from "dotenv";
dotenv.config();


const app = express();
const PORT = 5000;
app.use(
  cors({
    origin: ["http://localhost:3000"], // 👈 your Next.js frontend URL
    credentials: true, // 👈 allows cookies, tokens, sessions
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(cookieParser());
connectCloudinary();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


await mongoose.connect('mongodb+srv://pehlawank92:wahabdb-2@cluster0.69ukc.mongodb.net/inwood-next?retryWrites=true&w=majority&appName=Cluster0').then(() => {
    console.log('DATABASE CONTECTED');
    
})
app.get('/', (req,res) => res.send('server is running inwood'));
app.use('/api/auth', authRoutes);
app.use('/api/product', productRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/order', orderRoutes);

// app.listen(PORT, () => {
//     console.log("SERVER IS RUNNING ON", PORT);
// });

export default app;
