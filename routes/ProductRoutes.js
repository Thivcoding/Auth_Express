import express from "express";


import { addProduct, getProducts } from "../controller/ProductController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const router = express.Router();

// Any logged-in user can view products
router.get("/", getProducts);

// Only admin can add products
router.post("/", verifyToken([1]), addProduct);

export default router;
