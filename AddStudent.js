import { useState } from 'react';
import './AddStudent.css';

const SUBJECTS = ['math', 'science', 'english', 'history', 'computer'];

const empty = { name: '', math: '', science: '', english: '', history: '', computer: '' };

export default function AddStudent({ onAdd }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setSuccess(false);
  }

  function validate() {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = 'Name is required.';
    }

    SUBJECTS.forEach((sub) => {
      const val = Number(form[sub]);
      if (form[sub] === '') {
        newErrors[sub] = 'Required.';
      } else if (isNaN(val) || val < 0 || val > 100) {
        newErrors[sub] = '0–100 only.';
      }
    });

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: form.name.trim(),
      math: Number(form.math),
      science: Number(form.science),
      english: Number(form.english),
      history: Number(form.history),
      computer: Number(form.computer),
    };

    onAdd(newStudent);
    setForm(empty);
    setErrors({});
    setSuccess(true);
  }

  return (
    <div className="add-student">
      <h2 className="add-title">➕ Add New Student</h2>
      <p className="add-subtitle">Enter student name and marks out of 100</p>

      {success && (
        <div className="add-success">
          ✅ Student added successfully!
        </div>
      )}

      <form onSubmit={handleSubmit} className="add-form">
        <div className="add-form-grid">

          <div className="form-group full-width">
            <label className="form-label">Student Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Ravi Kumar"
              className={`form-input ${errors.name ? 'input-error' : ''}`}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          {SUBJECTS.map((sub) => (
            <div className="form-group" key={sub}>
              <label className="form-label">
                {sub.charAt(0).toUpperCase() + sub.slice(1)}
              </label>
              <input
                type="number"
                name={sub}
                value={form[sub]}
                onChange={handleChange}
                placeholder="0 – 100"
                min="0"
                max="100"
                className={`form-input ${errors[sub] ? 'input-error' : ''}`}
              />
              {errors[sub] && <p className="error-text">{errors[sub]}</p>}
            </div>
          ))}

        </div>

        <div className="add-actions">
          <button type="submit" className="btn-add">Add Student</button>
          <button
            type="button"
            className="btn-reset"
            onClick={() => { setForm(empty); setErrors({}); setSuccess(false); }}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}