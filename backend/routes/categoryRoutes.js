const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const categoryController = require("../controllers/categoryController");

router.get("/", authMiddleware, categoryController.getAll);
router.post("/", authMiddleware, categoryController.create);
router.get("/notes/:id", authMiddleware, categoryController.getNotesByCategory);
router.delete("/:id", authMiddleware, categoryController.delete);

module.exports = router;
