import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import StudentList from "./components/StudentList";
import ProgressTracker from "./components/ProgressTracker";

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>HifzTrack</h1>

        {/* Navigation bar */}
        <nav style={{ marginBottom: "10px" }}>
          <Link to="/" style={{ marginRight: "10px" }}>
            Students
          </Link>
          <Link to="/progress">Progress Tracker</Link>
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/progress" element={<ProgressTracker />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
