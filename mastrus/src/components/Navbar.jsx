import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="brand">
        React Vite Mastruz Com Leite
      </div>
      <nav>
        <ul className="menu">
          <li>
            <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : undefined}>
              Início
            </NavLink>
          </li>
          <li>
            <NavLink to="/sobre" className={({ isActive }) => isActive ? 'active' : undefined}>
              Sobre
            </NavLink>
          </li>
          <li>
            <NavLink to="/feedbacks" className={({ isActive }) => isActive ? 'active' : undefined}>
              Feedback
            </NavLink>
          </li>
          <li>
            <NavLink to="/contato" className={({ isActive }) => isActive ? 'active' : undefined}>
              Contato
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
