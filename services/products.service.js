import prisma from "../lib/prisma.js";

export async function findAllProducts() {
  const products = await prisma.product.findMany({
    orderBy: { createAt: "desc" },
  });

  return products;
}

export async function createProduct(data) {
  const newProduct = await prisma.product.create({
    data,
  });

  return newProduct;
}

export async function searchProductsByName(q) {
  return await prisma.product.findMany({
    where: {
      name: {
        contains: q,
      },
    },
  });
}

export async function findProductsByCategory(categoryId) {
  return await prisma.product.findMany({
    where: {
      categoryId,
    },
    include: {
      category: true,
    },
  });
}
