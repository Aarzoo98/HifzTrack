// src/components/ProgressTracker.jsx
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../api/axios";
import "./ProgressTracker.css";

export default function ProgressTracker() {
  // --- UI / data state
  const location = useLocation(); // to read ?studentId= from URL
  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(true);

  const [selectedStudentId, setSelectedStudentId] = useState("");
  const [progressEntries, setProgressEntries] = useState([]);
  const [loadingProgress, setLoadingProgress] = useState(false);

  // Form state (used for both Add and Edit)
  const initialForm = {
    surah_name: "",
    ayah_start: "",
    ayah_end: "",
    juz_number: "",
    status: "In Progress", // default
  };
  const [form, setForm] = useState(initialForm);
  const [editingEntry, setEditingEntry] = useState(null); // null => add mode; object => edit mode

  // feedback
  const [statusMsg, setStatusMsg] = useState({ text: "", type: "" }); // type: success | error

  // ---------------------------------------------------------------------
  // Load students on mount and pre-select from query param if present
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sid = params.get("studentId");
    if (sid) setSelectedStudentId(sid);

    const fetchStudents = async () => {
      try {
        const res = await api.get("/students");
        setStudents(res.data || []);
      } catch (err) {
        console.error("Error fetching students:", err);
        showStatus("Failed to load students.", "error");
      } finally {
        setLoadingStudents(false);
      }
    };

    fetchStudents();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once

  // ---------------------------------------------------------------------
  // Helper to show a temporary status message
  function showStatus(text, type = "success", ms = 3000) {
    setStatusMsg({ text, type });
    setTimeout(() => setStatusMsg({ text: "", type: "" }), ms);
  }

  // ---------------------------------------------------------------------
  // Fetch progress entries for the currently selected student
  const fetchProgress = async (studentId) => {
    if (!studentId) return;
    setLoadingProgress(true);
    try {
      const res = await api.get(`/progress/${studentId}`);
      // backend returns 404 when none found — normalize to empty array
      setProgressEntries(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      // If backend returns 404 (no entries), treat as empty list; otherwise log error
      if (err.response && err.response.status === 404) {
        setProgressEntries([]);
      } else {
        console.error("Error fetching progress:", err);
        showStatus("Failed to load progress entries.", "error");
        setProgressEntries([]);
      }
    } finally {
      setLoadingProgress(false);
    }
  };

  // ---------------------------------------------------------------------
  // Called when user clicks "Load Progress" or when preselected studentId changes
  const handleLoadProgress = () => {
    if (!selectedStudentId) {
      showStatus("Please select a student first.", "error");
      return;
    }
    // Update URL query param (so link/bookmark works)
    const url = new URL(window.location.href);
    url.searchParams.set("studentId", selectedStudentId);
    window.history.replaceState({}, "", url.toString());

    fetchProgress(selectedStudentId);
  };

  // If selectedStudentId changed from query param on mount, auto-load progress
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sid = params.get("studentId");
    if (sid) {
      // If students list is still loading, wait until next user interaction — but we can attempt fetch
      fetchProgress(sid);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search]);

  // ---------------------------------------------------------------------
  // Form helpers
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingEntry(null);
  };

  const validateForm = () => {
    if (!form.surah_name || form.surah_name.trim() === "") {
      showStatus("Surah name is required.", "error");
      return false;
    }
    const start = parseInt(form.ayah_start, 10);
    const end = parseInt(form.ayah_end, 10);
    if (!Number.isInteger(start) || start < 1) {
      showStatus("Valid ayah_start is required.", "error");
      return false;
    }
    if (!Number.isInteger(end) || end < start) {
      showStatus("ayah_end must be an integer >= ayah_start.", "error");
      return false;
    }
    const juz = parseInt(form.juz_number, 10);
    if (!Number.isInteger(juz) || juz < 1 || juz > 30) {
      showStatus("juz_number must be between 1 and 30.", "error");
      return false;
    }
    if (form.status && !["In Progress", "Completed"].includes(form.status)) {
      showStatus("Invalid status.", "error");
      return false;
    }
    return true;
  };

  // ---------------------------------------------------------------------
  // Add new progress or update existing one
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedStudentId) {
      showStatus("Please select a student first.", "error");
      return;
    }
    if (!validateForm()) return;

    const payload = {
      student_id: parseInt(selectedStudentId, 10),
      surah_name: form.surah_name.trim(),
      ayah_start: parseInt(form.ayah_start, 10),
      ayah_end: parseInt(form.ayah_end, 10),
      juz_number: parseInt(form.juz_number, 10),
      status: form.status || "In Progress",
    };

    try {
      if (editingEntry) {
        // PATCH existing entry
        const res = await api.patch(`/progress/${editingEntry.id}`, {
          surah_name: payload.surah_name,
          ayah_start: payload.ayah_start,
          ayah_end: payload.ayah_end,
          juz_number: payload.juz_number,
          status: payload.status,
        });
        showStatus("Progress updated.", "success");
      } else {
        // POST new entry
        const res = await api.post("/progress", payload);
        showStatus("Progress added.", "success");
      }
      // reload list
      await fetchProgress(selectedStudentId);
      resetForm();
    } catch (err) {
      console.error("Save error:", err);
      showStatus("Failed to save progress.", "error");
    }
  };

  // ---------------------------------------------------------------------
  // Delete an entry
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this progress entry?")) return;
    try {
      await api.delete(`/progress/${id}`);
      showStatus("Entry deleted.", "success");
      // reload
      await fetchProgress(selectedStudentId);
    } catch (err) {
      console.error("Delete error:", err);
      showStatus("Failed to delete entry.", "error");
    }
  };

  // ---------------------------------------------------------------------
  // Start editing an entry (prefill form)
  const handleEdit = (entry) => {
    setEditingEntry(entry);
    setForm({
      surah_name: entry.surah_name ?? "",
      ayah_start: entry.ayah_start?.toString() ?? "",
      ayah_end: entry.ayah_end?.toString() ?? "",
      juz_number: entry.juz_number?.toString() ?? "",
      status: entry.status ?? "In Progress",
    });
    // scroll to form (nice UX)
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ---------------------------------------------------------------------
  // Render
  return (
    <div className="progress-container">
      <h2>Hifz Progress Tracker</h2>

      <div className="selector-card">
        <label htmlFor="studentSelect">Select student</label>

        {loadingStudents ? (
          <div className="loading-inline">Loading students...</div>
        ) : (
          <select
            id="studentSelect"
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
          >
            <option value="">— Select a student —</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} {s.age ? `— ${s.age}` : ""} {s.hifz_level ? `— ${s.hifz_level}` : ""}
              </option>
            ))}
          </select>
        )}

        <div className="actions">
          <button onClick={handleLoadProgress} className="primary">
            Load Progress
          </button>
          <button
            onClick={() => {
              setSelectedStudentId("");
              const url = new URL(window.location.href);
              url.searchParams.delete("studentId");
              window.history.replaceState({}, "", url.toString());
              setProgressEntries([]);
            }}
            className="muted"
          >
            Clear
          </button>
        </div>

        {statusMsg.text && (
          <p className={statusMsg.type === "error" ? "error" : "status-success"}>
            {statusMsg.text}
          </p>
        )}
      </div>

      {/* ------- Progress list / table ------- */}
      <div className="progress-list-card">
        {loadingProgress ? (
          <div className="loading-inline">Loading progress...</div>
        ) : progressEntries.length === 0 ? (
          <p className="muted">No progress entries found. Add one below!</p>
        ) : (
          <table className="progress-table">
            <thead>
              <tr>
                <th>Surah</th>
                <th>Ayah Range</th>
                <th>Juz</th>
                <th>Status</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {progressEntries.map((entry) => (
                <tr key={entry.id}>
                  <td>{entry.surah_name}</td>
                  <td>{entry.ayah_start} - {entry.ayah_end}</td>
                  <td>{entry.juz_number}</td>
                  <td>{entry.status}</td>
                  <td>{entry.updated_at ? new Date(entry.updated_at).toLocaleString() : "-"}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(entry)}>Edit</button>
                    <button className="delete-btn" onClick={() => handleDelete(entry.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ------- Add / Edit form ------- */}
      <div className="form-card">
        <h3>{editingEntry ? "Edit Progress Entry" : "Add New Progress Entry"}</h3>
        <form onSubmit={handleSubmit}>
          <input
            name="surah_name"
            placeholder="Surah name"
            value={form.surah_name}
            onChange={handleFormChange}
            disabled={!selectedStudentId}
          />
          <div style={{ display: "flex", gap: 8 }}>
            <input
              name="ayah_start"
              placeholder="Ayah start"
              value={form.ayah_start}
              onChange={handleFormChange}
              disabled={!selectedStudentId}
            />
            <input
              name="ayah_end"
              placeholder="Ayah end"
              value={form.ayah_end}
              onChange={handleFormChange}
              disabled={!selectedStudentId}
            />
            <input
              name="juz_number"
              placeholder="Juz # (1-30)"
              value={form.juz_number}
              onChange={handleFormChange}
              disabled={!selectedStudentId}
            />
          </div>

          <select name="status" value={form.status} onChange={handleFormChange} disabled={!selectedStudentId}>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button type="submit" className="primary" disabled={!selectedStudentId}>
              {editingEntry ? "Update" : "Add"}
            </button>
            {editingEntry && (
              <button
                type="button"
                className="muted"
                onClick={() => resetForm()}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
