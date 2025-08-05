const Category = require("../models/Category");
const Note = require("../models/Note");

const categoryService = {
  getAllByUser: async (userId) => {
    if (!userId) throw new Error("Falta el userId");
    return await Category.find({ userId }).sort({ name: 1 }); // Orden alfabético
  },

  create: async (name, userId) => {
    if (!name || !userId) throw new Error("Nombre o userId faltante");

    const existing = await Category.findOne({ name, userId });
    if (existing) throw new Error("La categoría ya existe para este usuario");

    const newCategory = new Category({ name, userId });
    await newCategory.save();
    return newCategory;
  },

  getNotesByCategory: async (categoryId, userId) => {
    if (!categoryId || !userId) throw new Error("Faltan datos");

    const category = await Category.findOne({ _id: categoryId, userId });
    if (!category) throw new Error("Categoría no encontrada");

    return await Note.find({ categoryId, userId }).sort({ createdAt: -1 });
  },

  delete: async (categoryId, userId) => {
    if (!categoryId || !userId) throw new Error("Faltan datos");

    const category = await Category.findOne({ _id: categoryId, userId });
    if (!category) throw new Error("Categoría no encontrada");

    await category.deleteOne();
    return { message: "Categoría eliminada correctamente" };
  },
};

module.exports = categoryService;
