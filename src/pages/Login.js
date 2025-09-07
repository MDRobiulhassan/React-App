import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Login Submitted!\nEmail: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="card p-4 shadow w-50 mx-auto mt-5">
      <h2 className="mb-3 text-center">Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div className="text-center">
          <button type="submit" className="btn btn-success mb-3">
            Login
          </button>
        </div>
      </form>
      <p className="text-center">
        Don’t have an account?{" "}
        <Link to="/register" className="text-decoration-none">
          Sign Up
        </Link>
      </p>
    </div>
  );
}

export default Login;
