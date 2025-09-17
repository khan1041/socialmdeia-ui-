

import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const UserContext = createContext();

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState([]);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);
   const [token, setToken] = useState(localStorage.getItem("token") );
  async function registerUser(formdata, navigate, fetchPosts) {
    setLoading(true);
    try {
      const { data } = await axios.post("https://socialmdeia-backend.onrender.com/api/auth/register", formdata);
    console.log(data)
      toast.success(data.message);
      setIsAuth(true);
      setUser(data.user);
      navigate("/");
      setLoading(false);
      fetchPosts();
    } catch (error) {
      toast.error(error.response.data.message);
      setLoading(false);
    }
  }

   const storetokenInLs =(serverToken)=>{
     setToken(serverToken)
     localStorage.setItem("token",serverToken)
   }
 
   let isLoggedIn=!!token;
   console.log(isLoggedIn)




  async function loginUser(email, password, navigate, fetchPosts) {
    setLoading(true);
    try {
      const { data } = await axios.post("https://socialmdeia-backend.onrender.com/api/auth/login", {
        email,
        password,
        navigate,
      });
      storetokenInLs(data.token);
      toast.success(data.message);
      setIsAuth(true);
      setUser(data.user);
      navigate("/");
      setLoading(false);
      fetchPosts();
    } catch (error) {
      toast.error(error.response.data.message);
      setLoading(false);
    }
  }

  async function fetchUser() {
    try {
      const { data } = await axios.get(`https://socialmdeia-backend.onrender.com/api/user/me`,{
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setUser(data);
      setIsAuth(true);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setIsAuth(false);
      setLoading(false);
    }
  }

  async function logoutUser(navigate) {
    localStorage.removeItem("token");
    setUser([]);
    setIsAuth(false);
    navigate("/login");
    toast.success("Logged out successfully");
  }

  async function followUser(id, fetchUser) {
  try {
    const token = localStorage.getItem("token");

    const config = {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    };
    
    // Corrected line: passing null as the data and config as the third argument
    const { data } = await axios.post("https://socialmdeia-backend.onrender.com/api/user/follow/" + id, null, config);

    toast.success(data.message);
    fetchUser();
  } catch (error) {
    toast.error(error.response.data.message);
  }
}

  async function updateProfilePic(id, formdata, setFile) {
    try {
      const token= localStorage.getItem("token");
  
      const config={
        headers:{
          "Authorization":`Bearer ${token}`
        }
      }
      const { data } = await axios.put("https://socialmdeia-backend.onrender.com/api/user/" + id, formdata, config);
      toast.success(data.message);
      fetchUser();
      setFile(null);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }
  async function updateProfileName(id, name, setShowInput) {
    try {
      const token= localStorage.getItem("token");
  
      const config={
        headers:{
          "Authorization":`Bearer ${token}`
        }
      }


      const { data } = await axios.put("https://socialmdeia-backend.onrender.com/api/user/" + id, { name }, config);
      toast.success(data.message);
      fetchUser();
      setShowInput(false);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <UserContext.Provider
      value={{
        loginUser,
        storetokenInLs,
        isAuth,
        setIsAuth,
        isLoggedIn,
        user,
        setUser,
        loading,
        logoutUser,
        registerUser,
        followUser,
        updateProfilePic,
        updateProfileName,
      }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

export const UserData = () => useContext(UserContext);