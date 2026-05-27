import React from "react";
import AddTodo from "./pages/AddTodo";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AllTodo from "./pages/AllTodo";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./component/ProtectedRoute";
import Login from "./pages/Login";
import Create from "./pages/Create";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          //public route
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/create" element={<Create />} />
          //Protected Route
          <Route element={<ProtectedRoute />}>
            <Route path="/add" element={<AddTodo />} />
            <Route path="/all" element={<AllTodo />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
