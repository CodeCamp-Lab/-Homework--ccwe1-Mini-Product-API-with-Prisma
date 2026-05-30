import express from "express";
import productsRoutes from "./routes/products.routes.js";
import categoriesRoutes from "./routes/categories.routes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/products", productsRoutes);
app.use("/categories", categoriesRoutes);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
