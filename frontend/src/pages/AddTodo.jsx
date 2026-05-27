import React, { useState } from "react";
import Layout from "../layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { PlusCircle } from "lucide-react";

function AddTodo() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Handle Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description) {
      return toast.error("Please fill both title and description.");
    }

    try {
      const res = await axios.post(
        "https://todo-vz6m.onrender.com/api/todo/add",
        {
          title,
          description,
        }
      );

      console.log("Todo added:", res.data);

      toast.success("Successfully Added!");

      setTitle("");
      setDescription("");
    } catch (error) {
      toast.error("Something went wrong please try again later");
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-cyan-100 flex justify-center items-center px-4">
        
        {/* Card */}
        <div className="w-full max-w-lg bg-white shadow-2xl rounded-3xl p-8">
          
          {/* Heading */}
          <div className="flex flex-col items-center mb-8">
            <div className="bg-blue-500 p-4 rounded-full shadow-lg">
              <PlusCircle className="text-white" size={35} />
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mt-4">
              Add New Todo
            </h1>

            <p className="text-gray-500 text-sm mt-2">
              Stay organized and boost your productivity
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            
            {/* Title */}
            <div>
              <label
                htmlFor="title"
                className="block mb-2 font-semibold text-gray-700"
              >
                Todo Title
              </label>

              <input
                id="title"
                type="text"
                value={title}
                placeholder="Enter your todo title..."
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400 transition"
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Description */}
            <div>
              <label
                htmlFor="description"
                className="block mb-2 font-semibold text-gray-700"
              >
                Description
              </label>

              <textarea
                id="description"
                rows="4"
                value={description}
                placeholder="Write todo description..."
                className="w-full border border-gray-300 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-400 transition resize-none"
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-4 bg-blue-500 hover:bg-blue-600 transition-all duration-300 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-xl"
            >
              Add Todo
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

export default AddTodo;