import {
  findAllProducts,
  createProduct as createProductService,
  searchProductsByName,
  findProductsByCategory,
} from "../services/products.service.js";

export async function getProducts(req, res) {
  try {
    const products = await findAllProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createProduct(req, res) {
  try {
    const { name, description, price, stock, categoryId } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Product name is required" });
    }
    if (price === undefined || price === null) {
      return res.status(400).json({ error: "Product price is required" });
    }

    const productData = {
      name,
      description: description || null,
      price: Number(price),
      stock: stock !== undefined && stock !== null ? Number(stock) : 0,
      categoryId: categoryId !== undefined && categoryId !== null ? Number(categoryId) : null,
    };

    const newProduct = await createProductService(productData);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function searchProducts(req, res) {
  try {
    const { q } = req.query;
    if (q === undefined) {
      return res.status(400).json({ error: "Search query 'q' is required" });
    }
    const products = await searchProductsByName(String(q));
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getProductsByCategory(req, res) {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ error: "Category ID is required" });
    }
    const categoryId = Number(id);
    if (isNaN(categoryId)) {
      return res.status(400).json({ error: "Category ID must be a number" });
    }
    const products = await findProductsByCategory(categoryId);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}