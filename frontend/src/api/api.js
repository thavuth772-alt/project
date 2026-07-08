import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

export const getEmployees = () => axios.get(`${API_BASE_URL}/employees`);

export const addEmployee = (employee) =>
  axios.post(`${API_BASE_URL}/employees`, employee);

export const deleteEmployee = (id) =>
  axios.delete(`${API_BASE_URL}/employees/${id}`);
