import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './App.css'
import Register from './pages/Register'
import Login from './pages/Login';
import UserAccount from './pages/UserAccount';
import Home from './pages/Home';
import { UserData } from "./context/UserContext";
import NavigationBar from './components/NavigationBar';
import Reels from './pages/Reels';
import Search from './pages/Search';
import Account from './pages/Account';
import ChatPage from './pages/ChatPage';
import { Loading } from './components/Loading';
import NotFound from './pages/NotFound';

function App() {
  const [count, setCount] = useState(0)
  const { loading, isAuth, user } = UserData();

  return (
    <>
  
        <BrowserRouter>
          <Routes>
            <Route path="/" element={isAuth ? <Home /> : <Login />} />
            <Route path="/reels" element={isAuth ? <Reels /> : <Login />} />
            <Route
              path="/account"
              element={ <Account /> }
            />
            <Route
              path="/user/:id"
              element={isAuth ? <UserAccount user={user} /> : <Login />}
            />
            <Route path="/login" element={<Login />} />
            <Route
              path="/register"
              element={!isAuth ? <Register /> : <Home />}
            />
            <Route path="*" element={<NotFound />} />
            <Route
              path="/register"
              element={!isAuth ? <Register /> : <Home />}
            />
            <Route path="/search" element={isAuth ? <Search /> : <Login />} />
            <Route
              path="/chat"
              element={isAuth ? <ChatPage user={user} /> : <Login />}
            />
          </Routes>
          {isAuth && <NavigationBar />}
        </BrowserRouter>
    </>
  )
}

export default App
