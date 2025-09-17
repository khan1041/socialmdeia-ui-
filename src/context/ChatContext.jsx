

import axios from "axios";
import { createContext, useContext, useState } from "react";
import toast from "react-hot-toast";

const ChatContext = createContext();

export const ChatContextProvider = ({ children }) => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  async function createChat(id) {
    try {
      const token = localStorage.getItem("token"); // Correct: Get the token
      const { data } = await axios.post("https://socialmdeia-backend.onrender.com/api/messages", {
        recieverId: id,
        message: "hii",
      }, {
        headers: {
          Authorization: `Bearer ${token}` // Correct: Send the token in the headers
        }
      });
 //setChats(data.data)

    } catch (error) {
      toast.error(error.response.data.message);
      console.log(error);
    }
}

  
  return (
    <ChatContext.Provider
      value={{ createChat, selectedChat, setSelectedChat, chats, setChats }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const ChatData = () => useContext(ChatContext);