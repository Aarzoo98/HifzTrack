import { useEffect } from "react";
import api from "../api/axios";

export default function TestAPI() {
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get("/students");
        console.log(res.data); // see student data in console
      } catch (err) {
        console.error("Error fetching students:", err);
      }
    };

    fetchStudents();
  }, []);

  return <h1>Check console for API response</h1>;
}