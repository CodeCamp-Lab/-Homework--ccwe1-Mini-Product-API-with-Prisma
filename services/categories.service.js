import prisma from "../lib/prisma.js";

export async function findAllCategories() {
  return await prisma.category.findMany();
}

export async function createCategory(data) {
  return await prisma.category.create({
    data,
  });
}
