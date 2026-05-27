import React from "react";
import Layout from "../layout/Layout";
import { PlusCircle } from "lucide-react";
import todoGif from "../assets/todo.gif";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const {user} = useAuth();
  return (
    <Layout>
      <div className="min-h-screen bg-white flex items-center justify-center px-6 py-10">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
              Manage Your <br />
              <span className="text-indigo-600">Daily Todos</span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed">
              Stay productive, focused, and stress-free with a modern todo app
              designed for humans.
            </p>

           {user ?
            <Link to="/add">
              <button className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-6 py-3 rounded-2xl shadow-lg font-semibold flex items-center gap-2">
                <PlusCircle size={20} />
                Add Todo
              </button>
            </Link>:
            <Link to="/login">
              <button className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-6 py-3 rounded-2xl shadow-lg font-semibold flex items-center gap-2">
                <PlusCircle size={20} />
                Get Started
              </button>
            </Link>
            }
          </div>

          <div className="relative flex justify-center items-center">
            <div className="absolute w-80 h-80 opacity-30"></div>

            <div className="relative">
              <img
                src={todoGif}
                alt="Todo Illustration"
                className="w-full max-w-md "
              />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Home;
