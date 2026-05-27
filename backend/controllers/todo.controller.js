const todoModel = require("../model/todo.model");
const userModel = require("../model/user.model");

exports.addTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    const { id } = req.user;
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized Access.",
      });
    }
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Please fill both titlw and description.",
      });
    }
    const newTodo = new todoModel({
      title,
      description,
      user: id,
    });
    await newTodo.save();
    return res.status(200).json({
      success: true,
      message: "Todo Added",
    });
  } catch (error) {
    console.log(error);
    console.log("error message:", error.message);
    console.log("Server Error");
  }
};
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const exist = await todoModel.findById(id);
    if (!exist) {
      return res.status(404).json({
        success: true,
        message: "Todo Not Found.",
      });
    }

    await todoModel.findByIdAndDelete(id);
    return res.status(200).json({
      success: true,
      message: "Todo Deleted.",
    });
  } catch (error) {
    console.log(error);
    console.log("Server Error");
  }
};

exports.getAllTodo = async (req, res) => {
  try {
    const { id } = req.user;
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized Access.",
      });
    }
    const todo = await todoModel.find({ user: id });
    return res.status(200).json({
      success: true,
      message: "All todo fetched",
      data: todo,
    });
  } catch (error) {
    console.log(error);
    console.log("Server Error");
  }
};
exports.markAsDone = async (req, res) => {
  try {
    const { isChecked } = req.body;
    const { tid } = req.params;
    const { id } = req.user;
    console.log("User id ", id)
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized Access.",
      });
    }
    if (isChecked === undefined || !id) {
      return res.status(400).json({
        success: false,
        message: "Check or ID Missing",
      });
    }

    const updatedTodo = await todoModel.findOneAndUpdate(
      { _id: tid, user: id },
      { isChecked: isChecked },
      { new: true },
    );

    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Marked Successfully.",
      data: updatedTodo,
    });
  } catch (error) {
    console.log(error);
  }
};

exports.completeRate = async (req, res) => {
  try {
    const { id } = req.user;
    const total = await todoModel.countDocuments({ user: id });
    const totalComplete = await todoModel.countDocuments({
      isChecked: true,
      user: id,
    });
    const percentage = Math.floor((totalComplete / total) * 100);
    if (percentage < 0) {
      percentage = 0;
    }
    return res.status(200).json({
      success: true,
      message: "Percentage fetch successfully.",
      data: percentage,
    });
  } catch (error) {
    console.log(error);
  }
};
