import React from "react";
import { Routes, Route, NavLink, useNavigate } from "react-router-dom";
import "./styles/globals.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Tim from "./pages/Tim";
import Galeri from "./pages/Galeri";
import Klub from "./pages/Klub";
import Pertandingan from "./pages/Pertandingan";
import { getUsername, logout } from './utils/auth';

export default function App() {
  const navigate = useNavigate();
  const username = getUsername();
  const doLogout = () => { logout(); navigate('/'); };

  return (
    <div className="app-root">
      <header className="site-header">
        <div className="header-inner">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS74nXkXXpyu5FaAIZWVW7kpoufpvwknMbIpg&s" alt="logo" className="nav-logo" />
          <nav className="nav">
            <NavLink to="/" end className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink>
            <NavLink to="/tim" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Tim</NavLink>
            <NavLink to="/galeri" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Galeri</NavLink>
            <NavLink to="/klub" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Klub</NavLink>
            <NavLink to="/pertandingan" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Pertandingan</NavLink>
            {username ? (
              <>
                <span className="nav-username">{username}</span>
                <button className="nav-logout" onClick={doLogout}>Logout</button>
              </>
            ) : (
              <NavLink to="/login" className={({isActive})=> isActive ? 'nav-link active' : 'nav-link'}>Login</NavLink>
            )}
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tim" element={<Tim />} />
          <Route path="/galeri" element={<Galeri />} />
          <Route path="/klub" element={<Klub />} />
          <Route path="/pertandingan" element={<Pertandingan />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="site-footer">© {new Date().getFullYear()} Banyumas FA</footer>
    </div>
  );
}