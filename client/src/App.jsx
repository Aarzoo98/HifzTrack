// client/src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";   // ⬅️ add this
import StudentList from "./components/StudentList";
import ProgressTracker from "./components/ProgressTracker";
import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import Home from "./pages/Home";
import Footer from "./components/Footer";

function App() {
  return (
      <Router>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/progress" element={<ProgressTracker />} />
          <Route path="/register" element={<StudentForm />} />
        </Routes>

        <Footer />

        {/* Toast system available everywhere */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#2b2b2b",       // dark card
              color: "#ffffff",
              borderRadius: "6px",
              padding: "12px 16px",
              fontSize: "0.95rem",
            },
            success: {
              style: {
                background: "#c19a3b",     // your gold primary
                color: "#ffffff",
              },
              iconTheme: {
                primary: "#ffffff",
                secondary: "#c19a3b",
              }
            },
            error: {
              style: {
                background: "#a88631",     // darker gold accent
                color: "#ffffff",
              },
              iconTheme: {
                primary: "#ffffff",
                secondary: "#a88631",
              }
            }
          }}
        />

      </Router>   
  );
}

export default App;
