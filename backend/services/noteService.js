const Note = require("../models/Note");
const Category = require("../models/Category");

const noteService = {
  getAll: async (userId) => {
    try {
      const notes = await Note.find({ userId })
        .populate({
          path: "categoryId",
          select: "name _id",
          strictPopulate: false, 
        })
        .sort({ createdAt: -1 });

      return notes;
    } catch (error) {
      throw new Error("Error al obtener las notas: " + error.message);
    }
  },

  create: async (data, userId) => {
    const { title, content, categoryId, priority } = data;

    if (!title || !content) throw new Error("Título y contenido requeridos");

    if (categoryId) {
      const exists = await Category.findById(categoryId);
      if (!exists) throw new Error("La categoría seleccionada no existe.");
    }

    const newNote = new Note({
      title,
      content,
      priority,
      userId,
      categoryId: categoryId || null,
    });

    await newNote.save();
    return newNote;
  },

  update: async (id, data, userId) => {
    const note = await Note.findOne({ _id: id, userId });
    if (!note) throw new Error("Nota no encontrada o no autorizada");

    Object.assign(note, data);
    await note.save();
    return note;
  },

  delete: async (id, userId) => {
    const note = await Note.findOne({ _id: id, userId });
    if (!note) throw new Error("Nota no encontrada o no autorizada");

    await note.deleteOne();
  },

  toggleArchive: async (id, userId) => {
    const note = await Note.findOne({ _id: id, userId });
    if (!note) throw new Error("Nota no encontrada o no autorizada");

    note.archived = !note.archived;
    await note.save();
    return note;
  },
};

module.exports = noteService;
