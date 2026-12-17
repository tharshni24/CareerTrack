import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';

export default function Layout() {
  return (
    <div className="layout">
      <Sidebar />
      <main><Outlet /></main>
    </div>
  );
}
