import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Registration";
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import ViewStudents from "./pages/ViewStudents";
import Navbar from "./components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to login */}
        

        <Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/dashboard" element={
  <>
    <Navbar />
    <Dashboard />
  </>
} />

        {/* Add Student */}
        <Route
          path="/add-student"
          element={
            <>
              <Navbar />
              <AddStudent />
            </>
          }
        />

        {/* View Students */}
        <Route
          path="/view-students"
          element={
            <>
              <Navbar />
              <ViewStudents />
            </>
          }
        />

        {/* Fallback Route */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
