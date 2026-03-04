import React from "react";
import { Link } from "react-router-dom";
import "./MainLayout.css";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="layout">
      <aside className="sidebar">
        <h2>HRMS Lite</h2>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/employees">Employees</Link>
          <Link to="/attendance">Attendance</Link>
        </nav>
      </aside>

      <main className="content">{children}</main>
    </div>
  );
};

export default MainLayout;
