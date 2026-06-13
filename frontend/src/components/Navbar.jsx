import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        🤖 AI Product Assistant
      </div>
      <ul className="navbar-links">
        <li><NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink></li>
        <li><NavLink to="/products" className={({isActive}) => isActive ? 'active' : ''}>Products</NavLink></li>
        <li><NavLink to="/chat" className={({isActive}) => isActive ? 'active' : ''}>💬 AI Chat</NavLink></li>
      </ul>
    </nav>
  );
}
