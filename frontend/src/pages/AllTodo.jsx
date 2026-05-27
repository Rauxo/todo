import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { Trash2, CheckCircle2, ClipboardList } from "lucide-react";

function AllTodo() {
  const [todos, setTodos] = useState([]);
  const [percentage, setPercentage] = useState(0);

  // Toggle Todo Status
  const handleOnChange = async (id, currentStatus) => {
    try {
      const newStatus = !currentStatus;

      await axios.post(`https://todo-vz6m.onrender.com/api/todo/mark/${id}`, {
        isChecked: newStatus,
      });

      setTodos((prev) =>
        prev.map((todo) =>
          todo._id === id
            ? { ...todo, isChecked: newStatus }
            : todo
        )
      );

      await fetchPercentage();
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Please try again later.");
    }
  };

  // Fetch Completion %
  const fetchPercentage = async () => {
    try {
      const res = await axios.get("https://todo-vz6m.onrender.com/api/todo/rate");
      setPercentage(res.data.data);
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    }
  };

  // Fetch Todos
  const fetchTodo = async () => {
    try {
      const res = await axios.get("https://todo-vz6m.onrender.com/api/todo/all");
      setTodos(res.data.data);
    } catch (error) {
      toast.error("Something went wrong.");
    }
  };

  // Delete Todo
  const handleDelete = async (id) => {
    try {
      await axios.delete(`https://todo-vz6m.onrender.com/api/todo/delete/${id}`);

      setTodos((prev) =>
        prev.filter((todo) => todo._id !== id)
      );

      await fetchPercentage();

      toast.success("Deleted Successfully.");
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong. Please try again later.");
    }
  };

  useEffect(() => {
    fetchTodo();
    fetchPercentage();
  }, []);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-100 px-4 py-10">
        
        {/* Heading */}
        <div className="max-w-6xl mx-auto mb-10">
          <div className="flex items-center gap-3 mb-4">
            <ClipboardList size={40} className="text-blue-500" />

            <h1 className="text-4xl font-bold text-gray-800">
              All Todos
            </h1>
          </div>

          {/* Completion Card */}
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold text-gray-700">
                Completion Rate
              </h2>

              <span className="text-2xl font-bold text-blue-500">
                {percentage}%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="bg-blue-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Todo Cards */}
        <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          
          {Array.isArray(todos) &&
            todos.toReversed().map((todo) => (
              <div
                key={todo._id}
                className={`rounded-3xl shadow-xl p-6 transition-all duration-300 hover:scale-[1.02] ${
                  todo.isChecked
                    ? "bg-green-50 border border-green-200"
                    : "bg-white"
                }`}
              >
                
                {/* Title */}
                <div className="flex justify-between items-start">
                  <h2
                    className={`text-2xl font-bold ${
                      todo.isChecked
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {todo.title}
                  </h2>

                  {todo.isChecked && (
                    <CheckCircle2 className="text-green-500" size={28} />
                  )}
                </div>

                {/* Description */}
                <p
                  className={`mt-3 ${
                    todo.isChecked
                      ? "line-through text-gray-400"
                      : "text-gray-600"
                  }`}
                >
                  {todo.description}
                </p>

                {/* Date */}
                <p className="text-sm text-gray-400 mt-4">
                  {new Date(todo.createdAt).toLocaleDateString()}
                </p>

                {/* Buttons */}
                <div className="flex justify-between items-center mt-6">
                  
                  {/* Checkbox */}
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={todo.isChecked || false}
                      onChange={() =>
                        handleOnChange(todo._id, todo.isChecked)
                      }
                      className="h-5 w-5 accent-green-500"
                    />

                    <span className="font-semibold text-green-600">
                      {todo.isChecked ? "Completed" : "Mark Done"}
                    </span>
                  </label>

                  {/* Delete */}
                  <button
                    className="bg-red-500 hover:bg-red-600 transition text-white p-3 rounded-xl shadow-md"
                    onClick={() => handleDelete(todo._id)}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))}
        </div>

        {/* Empty State */}
        {todos.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-20">
            <ClipboardList size={70} className="text-gray-400 mb-4" />

            <h2 className="text-2xl font-bold text-gray-500">
              No Todos Found
            </h2>

            <p className="text-gray-400 mt-2">
              Add your first task and stay productive 🚀
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}

export default AllTodo;