import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import ViewStudents from "./pages/ViewStudents";
import Navbar from "./components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/Dashboard" />} />
        <Route path="/login" element={<Login / >} />
        <Route
          path="/dashboard"
          element={
            <>
              <Navbar />
              <Dashboard />
            </>
          }
        />
        <Route
          path="/add-student"
          element={
            <>
              <Navbar />
              <AddStudent />
            </>
          }
        />
        <Route
          path="/view-students"
          element={
            <>
              <Navbar />
              <ViewStudents />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

function Sidebar() {
  return <div>Sidebar Component</div>;
}

export default App;