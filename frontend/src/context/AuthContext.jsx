import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const AuthContext = createContext();
// const BASE_URL = "http://localhost:5000";
const BASE_URL = "https://todo-vz6m.onrender.com";

axios.defaults.withCredentials = true;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);


  //check user loggen in or not when refresh the page
   useEffect(() => {
    const checkUserLoggedIn = async () => {
      try {
        const { data } = await axios.get(
          BASE_URL + "/api/auth/me"
        );

        if (data.success) {
          setUser(data.data);
        }
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUserLoggedIn();
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await axios.post(BASE_URL + "/api/auth/login", {
        email,
        password,
      });
      if (data.success) {
        setUser(data.data);
      }
      toast.success("Login Successful!");
    } catch (error) {
      console.error("Login failed", error);
      toast.error("Login Failed!");
    }
  };
  const logout = async () => {
    try {
      await axios.post(BASE_URL + "/api/auth/logout");
      setUser(null);
    } catch (error) {
      console.log("Logout Failed.");
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
