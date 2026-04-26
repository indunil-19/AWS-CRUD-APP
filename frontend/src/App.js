import React, { useState, useEffect } from "react";
import api from "./api";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await api.getAll();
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

  const handleAdd = async (employee) => {
    try {
      await api.create(employee);
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.message || "Error adding employee");
    }
  };

  const handleUpdate = async (employee) => {
    try {
      await api.update(editing._id, employee);
      setEditing(null);
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.message || "Error updating employee");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await api.remove(id);
      fetchEmployees();
    } catch (err) {
      alert(err.response?.data?.message || "Error deleting employee");
    }
  };

  const handleEdit = (employee) => {
    setEditing(employee);
  };

  const handleCancel = () => {
    setEditing(null);
  };

  return (
    <div className="app">
      <h1>Employee Management</h1>
      <EmployeeForm
        onSubmit={editing ? handleUpdate : handleAdd}
        initialData={editing}
        onCancel={editing ? handleCancel : null}
      />
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <EmployeeList
          employees={employees}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}

export default App;
