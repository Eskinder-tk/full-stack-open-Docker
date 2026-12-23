const express = require('express');
const { Todo } = require('../mongo');
const { REDISEARCH_LANGUAGE } = require('redis');
const router = express.Router();
const {set, get} = require('../redis/index')

/* GET todos listing. */
router.get('/', async (_, res) => {
  const todos = await Todo.find({})
  res.send(todos);
});

router.get('/stat', async (_, res) => {
  const raw = await get('added_todos');
  const addedTodos = raw ? Number(raw) : 0;
  res.json({ added_todos: addedTodos });
});

/* POST todo to listing. */
router.post('/', async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    done: false
  })
  const raw = await get('added_todos');
  const addedTodos = raw ? Number(raw) : 0;
  await set('added_todos', String(addedTodos + 1));
  res.send(todo);
});

const singleRouter = express.Router();

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params
  req.todo = await Todo.findById(id)
  if (!req.todo) return res.sendStatus(404)

  next()
}

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {
  await req.todo.delete()  
  res.sendStatus(200);
});

/* GET todo. */
router.get('/:id', async (req, res,) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).end();
    }
    res.json(todo);
  } catch (err) {
    return res.status(404).end();
  }
});

/* PUT todo. */
router.put('/:id', async (req, res) => {
  try {
    const { text, done } = req.body;
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      { text, done },
      { new: true, runValidators: true }
    );

    if (!updatedTodo) {
      return res.status(404).end();
    }
    res.json(updatedTodo);
  } catch (err) {
    return res.status(404).end();
  }
});

router.use('/:id', findByIdMiddleware, singleRouter)


module.exports = router;
