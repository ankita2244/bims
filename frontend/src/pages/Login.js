import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (email === "admin@example.com" && password === "admin") {
      localStorage.setItem("token", "bond-token");
      navigate("/dashboard");
    } else {
      setError("Invalid credentials! Please check email and password.");
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h2 className="text-primary fw-bold">BIMS</h2>
                  <p className="text-muted">Bond Information Management System</p>
                </div>

                <h4 className="text-center mb-4">Login</h4>

                {/* Development Credentials Display */}
                <div className="alert alert-info" role="alert">
                  <strong>Demo Credentials:</strong>
                  <br />
                  <small>
                    <strong>Email:</strong> admin@example.com<br />
                    <strong>Password:</strong> admin
                  </small>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={handleLogin}>
                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label">Password</label>
                    <input
                      type="password"
                      className="form-control"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-100 py-2">
                    Login
                  </button>
                </form>

                <div className="text-center mt-3">
                  <small className="text-muted">
                    © 2025 BIMS. All rights reserved.
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}