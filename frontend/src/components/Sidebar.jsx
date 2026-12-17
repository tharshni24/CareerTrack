import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="brand">CareerTrack</p>
      <nav>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/applications" end>Applications</NavLink>
        <NavLink to="/applications/new">Add application</NavLink>
      </nav>
    </aside>
  );
}
