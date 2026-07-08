import React, { useState } from "react";

function EmployeeForm({ onAddEmployee }) {
  const [formData, setFormData] = useState({
    name: "",
    experience: "",
    education: "",
    predicted_salary: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.experience ||
      !formData.education ||
      !formData.predicted_salary
    ) {
      alert("Please fill in all fields.");
      return;
    }

    onAddEmployee({
      ...formData,
      experience: parseFloat(formData.experience),
      predicted_salary: parseFloat(formData.predicted_salary),
    });

    setFormData({ name: "", experience: "", education: "", predicted_salary: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <h2>Add Employee</h2>

      <input
        type="text"
        name="name"
        placeholder="Employee Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="number"
        step="0.1"
        name="experience"
        placeholder="Experience (years)"
        value={formData.experience}
        onChange={handleChange}
      />

      <input
        type="text"
        name="education"
        placeholder="Education (e.g. B.Tech)"
        value={formData.education}
        onChange={handleChange}
      />

      <input
        type="number"
        step="0.01"
        name="predicted_salary"
        placeholder="Predicted Salary"
        value={formData.predicted_salary}
        onChange={handleChange}
      />

      <button type="submit">Add Employee</button>
    </form>
  );
}

export default EmployeeForm;
