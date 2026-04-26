import React, { useState, useEffect } from "react";

const emptyForm = { name: "", email: "", department: "", designation: "", salary: "" };

function EmployeeForm({ onSubmit, initialData, onCancel }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || "",
        email: initialData.email || "",
        department: initialData.department || "",
        designation: initialData.designation || "",
        salary: initialData.salary || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, salary: Number(form.salary) });
    if (!initialData) setForm(emptyForm);
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h2>{initialData ? "Edit Employee" : "Add Employee"}</h2>
      <div className="form-grid">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Department
          <input name="department" value={form.department} onChange={handleChange} required />
        </label>
        <label>
          Designation
          <input name="designation" value={form.designation} onChange={handleChange} required />
        </label>
        <label>
          Salary
          <input name="salary" type="number" value={form.salary} onChange={handleChange} required />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {initialData ? "Update" : "Add"}
        </button>
        {onCancel && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default EmployeeForm;
