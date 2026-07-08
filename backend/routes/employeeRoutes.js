const express = require("express");
const router = express.Router();
const pool = require("../db");

// CREATE - Add a new employee
router.post("/employees", async (req, res) => {
  try {
    const { name, experience, education, predicted_salary } = req.body;

    if (!name || experience === undefined || !education || predicted_salary === undefined) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const result = await pool.query(
      `INSERT INTO employees (name, experience, education, predicted_salary)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [name, experience, education, predicted_salary]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error while creating employee." });
  }
});

// READ - Get all employees
router.get("/employees", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM employees ORDER BY created_at DESC"
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error while fetching employees." });
  }
});

// READ - Get a single employee by id
router.get("/employees/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query("SELECT * FROM employees WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Employee not found." });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error while fetching employee." });
  }
});

// DELETE - Remove an employee by id
router.delete("/employees/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM employees WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Employee not found." });
    }

    res.status(200).json({ message: "Employee deleted successfully.", employee: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error while deleting employee." });
  }
});

module.exports = router;
