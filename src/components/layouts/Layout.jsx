import { Outlet, Link } from 'react-router-dom';
import Menu from '../Menu.jsx';

export default function Layout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="logo">
          Brick Lister
        </Link>
        <Menu />
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
