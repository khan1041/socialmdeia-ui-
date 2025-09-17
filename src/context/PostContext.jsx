

import axios from "axios";
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const PostContext = createContext();

export const PostContextProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [reels, setReels] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchPosts() {
    try {
      const { data } = await axios.get(`https://socialmdeia-backend.onrender.com/api/post/all`,{

        headers:{
          "Authorization":`Bearer ${localStorage.getItem("token")}`
        }

      });

      setPosts(data.posts);
      setReels(data.reels);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  const [addLoading, setAddLoading] = useState(false);

  async function addPost(formdata, setFile, setFilePrev, setCaption, type) {
    setAddLoading(true);
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
      const { data } = await axios.post("https://socialmdeia-backend.onrender.com/api/post/new?type=" + type, formdata, config);

      toast.success(data.message);
      fetchPosts();
      setFile("");
      setFilePrev("");
      setCaption("");
      setAddLoading(false);
    } catch (error) {
      toast.error(error.response.data.message);
      setAddLoading(false);
    }
  }

  // async function likePost(id) {
  //   try {
  //     const { data } = await axios.post(`http://localhost:3000/api/post/like/${id}`,{
  //       headers:{
  //         "Authorization":`Bearer ${localStorage.getItem("token")}`
  //       }
  //     });

  //     toast.success(data.message);
  //     fetchPosts();
  //   } catch (error) {
  //     toast.error(error.response.data.message);
  //   }
  // }


async function likePost(id) {
  try {
    const { data } = await axios.post(
      `https://socialmdeia-backend.onrender.com/api/post/like/${id}`,
      null, // This is the request body, which can be null or {}
      {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
      } // This is the configuration object for headers
    );

    toast.success(data.message);
    fetchPosts();
  } catch (error) {
    toast.error(error.response.data.message);
  }
}


  
async function addComment(id, comment, setComment, setShow) {
  try {
    const { data } = await axios.post(
      `https://socialmdeia-backend.onrender.com/api/post/comment/${id}`,
      { comment }, // This is the request body (the data)
      {
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
      } // This is the configuration object with headers
    );

    toast.success(data.message);
    fetchPosts(); // Assuming this is defined elsewhere
    setComment("");
    setShow(false);
  } catch (error) {
    toast.error(error.response.data.message);
  }
}


  async function deletePost(id) {
    setLoading(true);
    try {

      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const { data } = await axios.delete("https://socialmdeia-backend.onrender.com/api/post/" + id, config);

      toast.success(data.message);
      fetchPosts();
      setLoading(false);
    } catch (error) {
      toast.error(error.response.data.message);
      setLoading(false);
    }
  }

  async function deleteComment(id, commentId) {
    try {
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };
      const { data } = await axios.delete(
        `https://socialmdeia-backend.onrender.com/api/post/comment/${id}?commentId=${commentId}`,
        config
      );

      toast.success(data.message);
      fetchPosts();
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);
  return (
    <PostContext.Provider
      value={{
        reels,
        posts,
        addPost,
        likePost,
        addComment,
        loading,
        addLoading,
        fetchPosts,
        deletePost,
        deleteComment,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const PostData = () => useContext(PostContext);