import Task from "../models/Task.js";

export const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, dueDate } = req.body;

    if (!title || !dueDate) {
      res.status(400);
      throw new Error("Title and due date are required");
    }

    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      priority,
      dueDate
    });

    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (req, res, next) => {
  try {
    const { status, search, sort } = req.query;

    let query = { user: req.user._id };

    if (status === "completed") query.completed = true;
    if (status === "pending") query.completed = false;

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    let sortOption = { createdAt: -1 };

    if (sort === "oldest") sortOption = { createdAt: 1 };
    if (sort === "dueDate") sortOption = { dueDate: 1 };
    if (sort === "priority") sortOption = { priority: -1 };

    const tasks = await Task.find(query).sort(sortOption);

    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

export const getSingleTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      res.status(404);
      throw new Error("Task not found or unauthorized");
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });

    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      res.status(404);
      throw new Error("Task not found or unauthorized");
    }

    await task.deleteOne();

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const deleteCompletedTasks = async (req, res, next) => {
  try {
    await Task.deleteMany({
      user: req.user._id,
      completed: true
    });

    res.json({ message: "Completed tasks deleted" });
  } catch (error) {
    next(error);
  }
};

export const toggleTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!task) {
      res.status(404);
      throw new Error("Task not found or unauthorized");
    }

    task.completed = !task.completed;

    await task.save();

    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const getStats = async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id });

    const total = tasks.length;
    const completed = tasks.filter((task) => task.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter(
      (task) => !task.completed && new Date(task.dueDate) < new Date()
    ).length;

    res.json({
      total,
      completed,
      pending,
      overdue
    });
  } catch (error) {
    next(error);
  }
};