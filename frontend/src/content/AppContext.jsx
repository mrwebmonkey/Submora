import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "sonner";

// eslint-disable-next-line react-refresh/only-export-components
export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState(null);
  const [role, setRole] = useState(null); // NEW: to store user role

  // ✅ Fetch role from cookie
  const getUserRole = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/auth/role`, {
        withCredentials: true,
      });

      if (data.success && data.role) {
        setRole(data.role);
        return data.role;
      } else {
        throw new Error("Role not found");
      }
    } catch (error) {
      console.error("Error fetching role:", error);
      return null;
    }
  };

  const getStudentData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/student/auth/data`, {
        withCredentials: true,
      });

      if (data.success) {
        setUserData(data.studentData);
        setIsLoggedIn(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error fetching student data:", error);
      toast.error(error.message);
    }
  };

  const getTeacherData = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/teacher/auth/data`, {
        withCredentials: true,
      });

      if (data.success) {
        setUserData(data.teacherData);
        setIsLoggedIn(true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error fetching teacher data:", error);
      toast.error(error.message);
    }
  };

  const checkAuth = async () => {
    try {
      const userRole = await getUserRole();
      if (!userRole) throw new Error("No valid role");

      if (userRole === "student") {
        const { data } = await axios.get(`${backendUrl}/api/student/auth/is-auth`, {
          withCredentials: true,
        });

        if (data.success) {
          setIsLoggedIn(true);
          await getStudentData();
        } else {
          throw new Error("Student not authenticated");
        }
      } else if (userRole === "teacher") {
        const { data } = await axios.get(`${backendUrl}/api/teacher/auth/is-auth`, {
          withCredentials: true,
        });

        if (data.success) {
          setIsLoggedIn(true);
          await getTeacherData();
        } else {
          throw new Error("Teacher not authenticated");
        }
      }
    } catch (error) {
      console.warn("User not authenticated:", error.message);
      setIsLoggedIn(false);
      setUserData(null);
      setRole(null);
    }
  };

  const refreshTeacherData = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.get(`${backendUrl}/api/teacher/auth/data`);
      if (data.success) {
        setUserData(data.teacherData);
      }
    } catch (error) {
      console.error("Failed to refresh teacher data:", error.message);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const value = {
    backendUrl,
    isLoggedIn,
    setIsLoggedIn,
    userData,
    setUserData,
    role,
    setRole,
    checkAuth,
    getStudentData,
    getTeacherData,
    getUserRole,
    refreshTeacherData,
  };

  return <AppContext.Provider value={value}>{props.children}</AppContext.Provider>;
};
