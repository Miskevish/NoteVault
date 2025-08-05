const categoryService = require("../services/categoryService");

const categoryController = {
  getAll: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const categories = await categoryService.getAllByUser(req.user.id);
      res.json(categories);
    } catch (err) {
      res.status(500).json({
        message: "Error al obtener categorías",
        error: err.message,
      });
    }
  },

  create: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const { name } = req.body;
      const category = await categoryService.create(name, req.user.id);
      res.status(201).json(category);
    } catch (err) {
      res.status(400).json({
        message: "Error al crear categoría",
        error: err.message,
      });
    }
  },

  getNotesByCategory: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const { id } = req.params;
      const notes = await categoryService.getNotesByCategory(id, req.user.id);
      res.json(notes);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  },

  delete: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const { id } = req.params;
      const result = await categoryService.delete(id, req.user.id);
      res.status(200).json(result);
    } catch (err) {
      res.status(500).json({
        message: "Error al eliminar categoría",
        error: err.message,
      });
    }
  },
};

module.exports = categoryController;
