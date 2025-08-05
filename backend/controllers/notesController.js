const noteService = require("../services/noteService");
const Note = require("../models/Note");

const noteController = {
  getAll: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const notes = await noteService.getAll(req.user.id);
      res.json(notes);
    } catch (err) {
      console.error("🔥 Error al obtener notas:", err);
      res.status(500).json({ error: "Error interno al obtener notas" });
    }
  },

  create: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const newNote = await noteService.create(req.body, req.user.id);

      const populatedNote = await Note.findById(newNote._id).populate({
        path: "categoryId",
        select: "name _id",
        strictPopulate: false,
      });

      res.status(201).json(populatedNote);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  update: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const { id } = req.params;
      const updated = await noteService.update(id, req.body, req.user.id);
      res.json(updated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  delete: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const { id } = req.params;
      await noteService.delete(id, req.user.id);
      res.status(204).send();
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  archive: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const { id } = req.params;
      const archived = await noteService.toggleArchive(id, req.user.id);
      res.json(archived);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  getByCategory: async (req, res) => {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ error: "Usuario no autenticado" });
    }
    try {
      const { categoryId } = req.params;
      const notes = await Note.find({ categoryId, userId: req.user.id }).sort({
        createdAt: -1,
      });
      res.json(notes);
    } catch (err) {
      res.status(500).json({ error: "Error al obtener notas por categoría" });
    }
  },
};

module.exports = noteController;
