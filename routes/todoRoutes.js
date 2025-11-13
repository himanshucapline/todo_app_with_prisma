const express = require("express");
const prisma = require("../prismaClient.js");

const router = express.Router();

// ✅ Create Todo
router.post("/", async (req, res) => {
  try {
    const { title, description, status } = req.body;

    const newTodo = await prisma.todo.create({
      data: {
        title,
        description,
        status,
      },
    });

    res.json(newTodo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Get All Todos
router.get("/", async (req, res) => {
  try {
    const todos = await prisma.todo.findMany();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Update Todo
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const updatedTodo = await prisma.todo.update({
      where: { id: parseInt(id) },
      data: { title, description, status },
    });

    res.json(updatedTodo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete Todo
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.todo.delete({
      where: { id: parseInt(id) },
    });

    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
