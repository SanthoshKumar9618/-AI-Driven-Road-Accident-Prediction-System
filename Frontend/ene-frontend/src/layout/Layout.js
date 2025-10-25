// layout/Layout.js
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sideb';
import './Layout.css';

const Layout = () => {
  return (
    <div className="layout-container">
      <Navbar />
      <div className="layout-main">
        <Sidebar />
        <main className="layout-content">
          <div className="layout-inner">
            <Outlet /> {/* 👈 This will render your child routes */}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
