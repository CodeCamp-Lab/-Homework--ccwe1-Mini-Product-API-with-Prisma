import {
  findAllCategories,
  createCategory as createCategoryService,
} from "../services/categories.service.js";

export async function getCategories(req, res) {
  try {
    const categories = await findAllCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function createCategory(req, res) {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Category name is required" });
    }

    const newCategory = await createCategoryService({ name });
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
