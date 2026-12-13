import { NavLink } from "react-router-dom";
import { useCollection } from "../context/CollectionContext.jsx";

function Navbar() {
  const { profile, logout } = useCollection();
  return (
    <header className="topbar"><nav className="navbar">
      <NavLink to="/" end className="nav-brand"><span className="brand-icon">B</span><span>my collection</span></NavLink>
      <div className="nav-links"><NavLink to="/" end>Home</NavLink><NavLink to="/items">My books</NavLink><NavLink to="/about">About</NavLink></div>
      <div className="nav-user"><span className="nav-avatar">{profile.name.trim().charAt(0).toUpperCase()}</span><span className="nav-name">{profile.name}</span><button onClick={logout} className="logout-button">Log out</button></div>
    </nav></header>
  );
}

export default Navbar;
