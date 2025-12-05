import { db } from "../config/db.js";

export const Product = {
  create: async (name, description, price) => {
    const [result] = await db.execute(
      "INSERT INTO products (name, description, price) VALUES (?, ?, ?)",
      [name, description, price]
    );
    return result;
  },

  getAll: async () => {
    const [rows] = await db.execute("SELECT * FROM products");
    return rows;
  }
};
