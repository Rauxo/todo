const express = require('express');
const { addTodo, deleteTodo, getAllTodo, markAsDone, completeRate } = require('../controllers/todo.controller');
const authenticateToken = require('../middlewares/auth.middleware');

const router = express.Router();

router.post("/add",authenticateToken,addTodo);
router.get("/all",authenticateToken,getAllTodo);
router.post("/mark/:tid",authenticateToken,markAsDone)
router.get("/rate",authenticateToken,completeRate)
router.delete("/delete/:id",authenticateToken,deleteTodo);

module.exports = router;