import React from "react";

function EmployeeList({ employees, onDeleteEmployee }) {
  if (employees.length === 0) {
    return <p className="empty-state">No employee records found.</p>;
  }

  return (
    <table className="employee-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Experience (yrs)</th>
          <th>Education</th>
          <th>Predicted Salary</th>
          <th>Created At</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.name}</td>
            <td>{emp.experience}</td>
            <td>{emp.education}</td>
            <td>₹{Number(emp.predicted_salary).toLocaleString()}</td>
            <td>{new Date(emp.created_at).toLocaleString()}</td>
            <td>
              <button className="delete-btn" onClick={() => onDeleteEmployee(emp.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default EmployeeList;
