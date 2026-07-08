import React, { useEffect, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import { getEmployees, addEmployee, deleteEmployee } from "./api/api";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      const res = await getEmployees();
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleAddEmployee = async (employee) => {
    try {
      const res = await addEmployee(employee);
      setEmployees((prev) => [res.data, ...prev]);
    } catch (err) {
      console.error("Error adding employee:", err);
      alert("Failed to add employee.");
    }
  };

  const handleDeleteEmployee = async (id) => {
    try {
      await deleteEmployee(id);
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    } catch (err) {
      console.error("Error deleting employee:", err);
      alert("Failed to delete employee.");
    }
  };

  return (
    <div className="app-container">
      <h1>Employee Salary Management System</h1>

      <EmployeeForm onAddEmployee={handleAddEmployee} />

      <h2>Employee Records</h2>
      {loading ? (
        <p>Loading employees...</p>
      ) : (
        <EmployeeList employees={employees} onDeleteEmployee={handleDeleteEmployee} />
      )}
    </div>
  );
}

export default App;
