const Task = require('../models/Task');

// @desc    Get all tasks
// @route   GET /api/v1/tasks
// @access  Private
const getTasks = async (req, res) => {
    // Admins see all tasks, users see only their own
    const query = req.user.role === 'admin' ? {} : { user: req.user._id };
    const tasks = await Task.find(query).populate('user', 'name email');
    res.json(tasks);
};

// @desc    Create a task
// @route   POST /api/v1/tasks
// @access  Private
const createTask = async (req, res) => {
    const { title, description, status } = req.body;

    const task = new Task({
        user: req.user._id,
        title,
        description,
        status
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
};

// @desc    Get task by ID
// @route   GET /api/v1/tasks/:id
// @access  Private
const getTaskById = async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (task) {
        if (task.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            res.status(403);
            throw new Error('Not authorized to access this task');
        }
        res.json(task);
    } else {
        res.status(404);
        throw new Error('Task not found');
    }
};

// @desc    Update a task
// @route   PUT /api/v1/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
    const { title, description, status } = req.body;

    const task = await Task.findById(req.params.id);

    if (task) {
        if (task.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            res.status(403);
            throw new Error('Not authorized to update this task');
        }

        task.title = title || task.title;
        task.description = description || task.description;
        task.status = status || task.status;

        const updatedTask = await task.save();
        res.json(updatedTask);
    } else {
        res.status(404);
        throw new Error('Task not found');
    }
};

// @desc    Delete a task
// @route   DELETE /api/v1/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (task) {
        if (req.user.role !== 'admin' && task.user.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error('Not authorized to delete this task');
        }
        await task.deleteOne();
        res.json({ message: 'Task removed' });
    } else {
        res.status(404);
        throw new Error('Task not found');
    }
};

module.exports = { getTasks, createTask, getTaskById, updateTask, deleteTask };
