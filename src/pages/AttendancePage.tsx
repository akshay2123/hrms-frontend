import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { Attendance } from "../types/attendance";
import { Employee } from "../types/employee";
import { toast } from "react-toastify";
import "../pages/css/Attendance.css";

const AttendancePage = () => {
  const [records, setRecords] = useState<Attendance[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    employee: 0,
    date: "",
    status: "Present",
  });

  // FETCH ATTENDANCE
  const fetchAttendance = async () => {
    setLoading(true);

    try {
      const res = await API.get("/attendance/");
      setRecords(res.data);
    } catch {
      toast.error("Failed to load attendance");
    } finally {
      setLoading(false);
    }
  };

  // FETCH EMPLOYEES
  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees/");
      setEmployees(res.data);
    } catch {
      toast.error("Failed to load employees");
    }
  };

  // HANDLE INPUT CHANGE
  const handleChange = (e: any) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: name === "employee" ? Number(value) : value,
    });
  };

  // ADD ATTENDANCE
  const addAttendance = async () => {
    if (!form.employee) {
      toast.error("Please select employee");
      return;
    }

    if (!form.date) {
      toast.error("Please select date");
      return;
    }

    try {
      await API.post("/attendance/", form);

      toast.success("Attendance marked");

      // reload correct data
      fetchAttendance();

      setForm({
        employee: 0,
        date: "",
        status: "Present",
      });
    } catch {
      toast.error("Failed to mark attendance");
    }
  };

  // DELETE ATTENDANCE
  const deleteAttendance = async (id?: number) => {
    try {
      await API.delete(`/attendance/${id}/`);

      setRecords((prev) => prev.filter((rec) => rec.id !== id));

      toast.success("Attendance deleted");
    } catch {
      console.log("Delete attendance error handled");
    }
  };

  // GET EMPLOYEE NAME FROM ID
  const getEmployeeName = (id: number) => {
    const emp = employees.find((e) => e.id === id);
    return emp ? `${emp.full_name} (${emp.employee_id})` : id;
  };

  const today = new Date().toISOString().split("T")[0];

  const availableEmployees = employees.filter((emp) => {
    return !records.some(
      (rec) => rec.employee === emp.id && rec.date === today,
    );
  });

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    setForm((prev) => ({
      ...prev,
      date: today,
    }));

    fetchAttendance();
    fetchEmployees();
  }, []);

  return (
    <div className="attendance-page">
      <h2>Attendance</h2>

      {/* FORM */}
      <div className="attendance-form">
        <select name="employee" value={form.employee} onChange={handleChange}>
          <option value={0}>Select Employee</option>

          {availableEmployees
            .sort((a, b) => a.full_name.localeCompare(b.full_name))
            .map((emp) => (
              <option key={emp.id} value={emp.id}>
                {emp.full_name} ({emp.employee_id})
              </option>
            ))}
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>

        <button onClick={addAttendance} disabled={loading}>
          Mark Attendance
        </button>
      </div>

      {loading && <div className="loader">Loading...</div>}

      {/* TABLE */}
      <table className="attendance-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {records.map((rec) => (
            <tr key={rec.id}>
              <td>{getEmployeeName(rec.employee)}</td>
              <td>{rec.date}</td>
              <td>{rec.status}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteAttendance(rec.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendancePage;
