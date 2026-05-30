import express from "express";
import {
  getProducts,
  createProduct,
  searchProducts,
  getProductsByCategory,
} from "../controllers/products.controller.js";

const router = express.Router();

router.get("/", getProducts);
router.post("/", createProduct);
router.get("/search", searchProducts);
router.get("/by-category/:id", getProductsByCategory);

export default router;
