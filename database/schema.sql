-- Employee Salary Management System
-- PostgreSQL schema

CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    experience NUMERIC(4, 1) NOT NULL,        -- years of experience
    education VARCHAR(100) NOT NULL,          -- e.g. B.Tech, M.Tech, MBA
    predicted_salary NUMERIC(12, 2) NOT NULL, -- predicted / assigned salary
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Sample data (optional)
-- INSERT INTO employees (name, experience, education, predicted_salary)
-- VALUES ('John Doe', 3.5, 'B.Tech', 55000.00);
