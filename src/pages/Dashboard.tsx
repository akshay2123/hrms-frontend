import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import "../pages/css/Dashboard.css";

const Dashboard = () => {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [todayAttendance, setTodayAttendance] = useState(0);

  const fetchDashboardData = async () => {
    try {
      const empRes = await API.get("/employees/");
      setTotalEmployees(empRes.data.length);

      const attRes = await API.get("/attendance/");

      const today = new Date().toISOString().split("T")[0];

      const todayRecords = attRes.data.filter((rec: any) => rec.date === today);

      setTodayAttendance(todayRecords.length);
    } catch (error) {
      console.log("Dashboard error");
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <div className="dashboard-page">
      <h2>Dashboard</h2>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Total Employees</h3>
          <p>{totalEmployees}</p>
        </div>

        <div className="card">
          <h3>Attendance Today</h3>
          <p>{todayAttendance}</p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
