import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar: React.FC = () => (
  <nav className="navbar">
    <h2 className="logo">BlogApp</h2>
    <ul className="nav-links">
      <li><NavLink to="/" end>Trang chủ</NavLink></li>
      <li><NavLink to="/create">Viết bài</NavLink></li>
    </ul>
  </nav>
);

export default Navbar;
