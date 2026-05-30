import { NavLink, useLocation } from 'react-router-dom';

export default function Menu() {
  const { pathname } = useLocation();
  const partsActive =
    pathname === '/parts' || pathname.startsWith('/parts/');

  return (
    <nav className="menu">
      <NavLink to="/sets" className={({ isActive }) => (isActive ? 'active' : '')}>
        Zestawy
      </NavLink>
      <span className="menu-sep">|</span>
      <NavLink to="/parts" className={partsActive ? 'active' : ''}>
        Części
      </NavLink>
      <span className="menu-sep">|</span>
      <NavLink to="/help" className={({ isActive }) => (isActive ? 'active' : '')}>
        Pomoc
      </NavLink>
    </nav>
  );
}
