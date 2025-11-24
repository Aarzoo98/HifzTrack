import { useEffect, useState } from "react";
import api from "../api/axios"; // <-- use this, not "axios"
import StudentForm from "./StudentForm";
import "./StudentList.css";
import { formatDistanceToNow } from "date-fns";
import { useNavigate } from "react-router-dom";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState(null); // <-- for editing

  const navigate = useNavigate(); // for navigation after actions

  useEffect(() => {
    api //instead of axios
      .get("/students") // shorter and cleaner now!
      .then((res) => {
        // Sort by updated_at descending (most recently updated first)
        //   const sorted = res.data.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));
        //   setStudents(sorted);
        setStudents(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching students:", err);
        setLoading(false);
      });
  }, []);

  // Add a new student (called by StudentForm)
  const handleStudentAdded = (newStudent) => {
  setStudents((prevStudents) => {
    if (editingStudent) {
      // Update
      return prevStudents.map((s) => (s.id === newStudent.id ? newStudent : s));
    } else {
      // Add
      return [...prevStudents, newStudent];
    }
  });
  setEditingStudent(null);
};


  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    try {
      await api.delete(`/students/${id}`);
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } catch (error) {
      console.error("Error deleting student:", error);
      alert("Failed to delete student. Please try again.");
    }
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll to form
  };

  if (loading)
    return (
        <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading students...</p>
        </div>
    );

  return (
    <div className="student-container">
      <h2>Student Tracker</h2>

      {/* Student Form */}
      <StudentForm 
        onStudentAdded={handleStudentAdded}
        editingStudent={editingStudent} // pass to form
        cancelEdit={() => setEditingStudent(null)} 
      />

      {/* Display Students */}
      {students.length === 0 ? (
        <p style={{ marginTop: "20px" }}>No students found.</p>
      ) : (
        <ul className="student-list">
          {students.map((student) => (
            <li key={student.id}>
              <span>
                <strong>{student.name}</strong> — Age: {student.age} — Hifz Level:{" "}
                {student.hifz_level ?? "Not set"}
                <br />
                {/* <small>Last updated: {new Date(student.updated_at).toLocaleString()}</small> */}
                <small>Last updated: {formatDistanceToNow(new Date(student.updated_at), { addSuffix: true })}</small>
              </span>
              <button className="edit-btn" onClick={() => handleEdit(student)}>
                  Edit
              </button>
              <button 
                className="delete-btn" 
                onClick={() => handleDelete(student.id)}
              >
                Delete
              </button>
              <button
                className="view-btn"
                onClick={() => navigate(`/progress?studentId=${student.id}`)}
              >
                View Progress
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


export default StudentList;