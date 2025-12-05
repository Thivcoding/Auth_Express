import { Product } from "../models/ProductModel.js";

export const addProduct = async (req, res) => {
  try {
    const { name, description, price } = req.body;
    if (!name || !description || !price)
      return res.status(400).json({ error: "All fields are required" });

    const product = await Product.create(name, description, price);
    res.json({
      message: "Product added successfully",
      productId: product.insertId,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getProducts = async (req, res) => {
  try {
    const products = await Product.getAll();
    res.json(products);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};
