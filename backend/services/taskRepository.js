import Task from '../models/Task.js';

// In-memory data store fallback
let tasksInMemory = [];

export const taskRepository = {
  // Get all tasks with search, filter and sort
  async getAll({ search, status, sort }) {
    if (global.isUsingInMemoryFallback) {
      let results = [...tasksInMemory];

      if (status) {
        results = results.filter(task => task.status === status);
      }

      if (search) {
        const queryStr = search.toLowerCase();
        results = results.filter(task => 
          (task.title && task.title.toLowerCase().includes(queryStr)) ||
          (task.description && task.description.toLowerCase().includes(queryStr))
        );
      }

      // Sort: newest (descending) or oldest (ascending)
      const oldestFirst = sort === 'oldest';
      results.sort((a, b) => {
        const timeA = new Date(a.createdAt).getTime();
        const timeB = new Date(b.createdAt).getTime();
        return oldestFirst ? timeA - timeB : timeB - timeA;
      });

      return results;
    } else {
      const query = {};
      if (status) {
        query.status = status;
      }
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }
      const sortOrder = sort === 'oldest' ? 1 : -1;
      return await Task.find(query).sort({ createdAt: sortOrder });
    }
  },

  // Get task by ID
  async getById(id) {
    if (global.isUsingInMemoryFallback) {
      return tasksInMemory.find(task => task.id === id) || null;
    } else {
      // Wrap in try-catch in case ID is not a valid ObjectId
      try {
        return await Task.findById(id);
      } catch (err) {
        return null;
      }
    }
  },

  // Create a task
  async create({ title, description, status = 'Pending' }) {
    if (global.isUsingInMemoryFallback) {
      const newTask = {
        id: 'mem_' + Date.now().toString(36) + Math.random().toString(36).substring(2, 6),
        title,
        description,
        status,
        createdAt: new Date()
      };
      tasksInMemory.push(newTask);
      return newTask;
    } else {
      return await Task.create({ title, description, status });
    }
  },

  // Update a task
  async update(id, { title, description, status }) {
    if (global.isUsingInMemoryFallback) {
      const index = tasksInMemory.findIndex(task => task.id === id);
      if (index === -1) return null;

      const updatedTask = {
        ...tasksInMemory[index],
        ...(title !== undefined && { title }),
        ...(description !== undefined && { description }),
        ...(status !== undefined && { status })
      };
      tasksInMemory[index] = updatedTask;
      return updatedTask;
    } else {
      try {
        const updateData = {};
        if (title !== undefined) updateData.title = title;
        if (description !== undefined) updateData.description = description;
        if (status !== undefined) updateData.status = status;

        return await Task.findByIdAndUpdate(id, updateData, {
          new: true,
          runValidators: true
        });
      } catch (err) {
        return null;
      }
    }
  },

  // Delete a task
  async delete(id) {
    if (global.isUsingInMemoryFallback) {
      const index = tasksInMemory.findIndex(task => task.id === id);
      if (index === -1) return null;

      const deletedTask = tasksInMemory[index];
      tasksInMemory = tasksInMemory.filter(task => task.id !== id);
      return deletedTask;
    } else {
      try {
        return await Task.findByIdAndDelete(id);
      } catch (err) {
        return null;
      }
    }
  }
};

export default taskRepository;
