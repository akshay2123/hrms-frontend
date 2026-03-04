import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { Employee } from "../types/employee";
import { toast } from "react-toastify";
import "../pages/css/Employees.css";

const Employees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [form, setForm] = useState<Employee>({
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  });

  // INITIAL LOAD
  const fetchEmployees = async () => {
    setLoading(true);

    try {
      const res = await API.get("/employees/");
      setEmployees(res.data);
    } catch (error) {
      toast.error("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // INPUT CHANGE
  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADD OR UPDATE EMPLOYEE
  // const addEmployee = async () => {
  //   setLoading(true);

  //   try {
  //     if (editingId) {
  //       const res = await API.put(`/employees/${editingId}/`, form);

  //       // UPDATE STATE INSTANTLY
  //       setEmployees((prev) =>
  //         prev.map((emp) => (emp.id === editingId ? res.data : emp)),
  //       );

  //       toast.success("Employee updated successfully");
  //       setEditingId(null);
  //     } else {
  //       const res = await API.post("/employees/", form);

  //       // ADD TO TABLE INSTANTLY
  //       setEmployees((prev) => [...prev, res.data.data]);

  //       toast.success("Employee added successfully");
  //     }

  //     setForm({
  //       employee_id: "",
  //       full_name: "",
  //       email: "",
  //       department: "",
  //     });
  //   } catch (error) {
  //     console.log("Handled by interceptor");
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const addEmployee = async () => {
    try {
      if (editingId) {
        await API.put(`/employees/${editingId}/`, form);

        toast.success("Employee updated successfully");
        setEditingId(null);
      } else {
        await API.post("/employees/", form);

        toast.success("Employee added successfully");
      }

      setForm({
        employee_id: "",
        full_name: "",
        email: "",
        department: "",
      });

      // reload employees from backend
      fetchEmployees();
    } catch {
      toast.error("Operation failed");
    }
  };

  // EDIT BUTTON
  const handleEdit = (emp: Employee) => {
    setForm({
      employee_id: emp.employee_id,
      full_name: emp.full_name,
      email: emp.email,
      department: emp.department,
    });

    if (emp.id) {
      setEditingId(emp.id);
    }
  };

  // DELETE EMPLOYEE
  const deleteEmployee = async (id?: number) => {
    setLoading(true);

    try {
      await API.delete(`/employees/${id}/`);

      // REMOVE FROM TABLE INSTANTLY
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));

      toast.success("Employee deleted");
    } catch (error) {
      console.log("Delete error handled");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="employee-page">
      <h2>Employees</h2>

      {/* FORM */}
      <div className="employee-form">
        <input
          name="employee_id"
          placeholder="Employee ID"
          value={form.employee_id}
          onChange={handleChange}
        />

        <input
          name="full_name"
          placeholder="Full Name"
          value={form.full_name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
        />

        <button onClick={addEmployee} disabled={loading}>
          {editingId ? "Update" : "Add"}
        </button>
      </div>

      {/* LOADING */}
      {loading && <div className="loader">Loading...</div>}

      {/* TABLE */}
      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.employee_id}</td>
              <td>{emp.full_name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>

              <td>
                <button className="edit-btn" onClick={() => handleEdit(emp)}>
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteEmployee(emp.id)}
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

export default Employees;
