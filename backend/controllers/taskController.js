import taskRepository from '../services/taskRepository.js';

// GET all tasks
export const getTasks = async (req, res, next) => {
  try {
    const { search, status, sort } = req.query;
    const tasks = await taskRepository.getAll({ search, status, sort });
    
    res.status(200).json({
      success: true,
      count: tasks.length,
      storage: global.isUsingInMemoryFallback ? 'in-memory-fallback' : 'mongodb',
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// GET single task by ID
export const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await taskRepository.getById(id);
    
    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// CREATE a task
export const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    // Server-side validation
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Title is required and cannot be empty'
      });
    }

    if (!description || typeof description !== 'string' || description.trim() === '') {
      return res.status(400).json({
        success: false,
        error: 'Description is required and cannot be empty'
      });
    }

    // Status validation if provided
    if (status && !['Pending', 'In Progress', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status. Status must be Pending, In Progress, or Completed'
      });
    }

    const newTask = await taskRepository.create({
      title: title.trim(),
      description: description.trim(),
      status: status || 'Pending'
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: newTask
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE a task
export const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    // Server-side validation if fields are provided
    if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
      return res.status(400).json({
        success: false,
        error: 'Title cannot be empty'
      });
    }

    if (description !== undefined && (typeof description !== 'string' || description.trim() === '')) {
      return res.status(400).json({
        success: false,
        error: 'Description cannot be empty'
      });
    }

    if (status !== undefined && !['Pending', 'In Progress', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status. Status must be Pending, In Progress, or Completed'
      });
    }

    const updatedTask = await taskRepository.update(id, {
      ...(title !== undefined && { title: title.trim() }),
      ...(description !== undefined && { description: description.trim() }),
      ...(status !== undefined && { status })
    });

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        error: 'Task not found or update failed'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });
  } catch (error) {
    next(error);
  }
};

// DELETE a task
export const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedTask = await taskRepository.delete(id);

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        error: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: deletedTask
    });
  } catch (error) {
    next(error);
  }
};
