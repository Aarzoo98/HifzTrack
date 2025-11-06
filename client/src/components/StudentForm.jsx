// src/components/StudentForm.jsx
import { useState , useEffect } from "react";
import api from "../api/axios";
import "./StudentForm.css";

function StudentForm({ onStudentAdded, editingStudent, cancelEdit }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    country: "",
    state: "",
    hifzLevel: "", // New field: beginner / juz / completed
  });

  const [status, setStatus] = useState({ message: "", type: "" }); // for success/error messages
  const [submitting, setSubmitting] = useState(false);
  
  //reset form helper
  const resetForm = () => {
    setFormData({ name: "", age: "", gender: "", contact: "", country: "", state: "", hifzLevel: "" });
  };


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Populate form when editing
  useEffect(() => {
    if (editingStudent) {
      setFormData({
        name: editingStudent.name,
        age: editingStudent.age,
        gender: editingStudent.gender ?? "",
        contact: editingStudent.contact ?? "",
        country: editingStudent.country ?? "",
        state: editingStudent.state ?? "",
        hifzLevel: editingStudent.hifz_level ?? "",
      });
    } else {
      resetForm();
    }
  }, [editingStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.age || !formData.hifzLevel) {
      setStatus({ message: "Name, age, and Hifz level are required.", type: "error" });
      return;
    }

    setSubmitting(true);
    setStatus({ message: "", type: "" });

    try {
      let response;
      if (editingStudent) {
        // Edit mode
        response = await api.put(`/students/${editingStudent.id}`, {
          name: formData.name,
          age: parseInt(formData.age),
          gender: formData.gender,
          contact: formData.contact,
          country: formData.country,
          state: formData.state,
          hifz_level: formData.hifzLevel,
        });
      } else {
        // Add mode
        response = await api.post("/students", {
          name: formData.name,
          age: parseInt(formData.age),
          gender: formData.gender,
          contact: formData.contact,
          country: formData.country,
          state: formData.state,
          hifz_level: formData.hifzLevel,
        });
      }

      onStudentAdded(response.data); // notify parent to refresh list
      setStatus({
        message: editingStudent ? "Student updated successfully!" : "Student added successfully!",
        type: "success",
      });

      // Reset form
      resetForm();

      // 🕒 Automatically clear message after 3 seconds
      setTimeout(() => {
        setStatus({ message: "", type: "" });
      }, 3000);

      // Exit edit mode
      if (editingStudent) cancelEdit();
      
    } catch (error) {
      console.error("Error saving student:", error);
      setStatus({
        message: "Failed to save student. Please check input or server.",
        type: "error",
      });
      setTimeout(() => setStatus({ message: "", type: "" }), 3000);
    } finally {
        setSubmitting(false);
    }
  };

  return (
    <div className="form-card">
      <h3>{editingStudent ? "Edit Student" : "Add New Student"}</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          disabled={submitting}
          required
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
          disabled={submitting}
          required
        />
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          disabled={submitting}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          {/* <option value="Other">Other</option> */}
        </select>
        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={formData.contact}
          onChange={handleChange}
          disabled={submitting}
        />
        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
          disabled={submitting}
        />
        <input
          type="text"
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={handleChange}
          disabled={submitting}
        />

        {/* New field for Hifz level */}
        <select
          name="hifzLevel"
          value={formData.hifzLevel}
          onChange={handleChange}
          disabled={submitting}
          required
        >
          <option value="">Select Hifz Level</option>
          <option value="Beginner">Beginner</option>
          {[...Array(30)].map((_, i) => (
            <option key={i + 1} value={`Juz ${i + 1}`}>
              Juz {i + 1}
            </option>
          ))}
          <option value="Completed">Completed</option>
        </select>

        <button type="submit">{submitting ? "Saving..." : editingStudent ? "Update Student" : "Add Student"}</button>
        {editingStudent && <button type="button" onClick={cancelEdit} className="cancel-btn">Cancel</button>}
      </form>

      {status.message && 
        <p className={status.type === "error" ? "status-error" : "status-success"}>
            {status.message}
        </p>}
    </div>
  );
}

export default StudentForm;