import express from 'express';
import AuthRouter from './routes/AuthRouter.js';
import productRoutes from './routes/ProductRoutes.js';
import dotenv from 'dotenv'
dotenv.config();

const app = express();

// MIDDLEWARE
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ROUTES
app.use("/api/auth", AuthRouter);
// app.use("/api", protectedRoutes);

// Product routes
app.use("/api/products", productRoutes);

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on PORT http://localhost:${process.env.PORT}`);
})