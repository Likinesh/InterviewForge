import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import Loader from "../../../components/Loader";
import { useAuth } from "../hooks/useAuth";
import { useAnalytics } from "../../../hooks/useAnalytics";
import SEO from "../../../components/SEO";

const Register = () => {
  const navigate = useNavigate();
  const { loading, handleRegister } = useAuth();
  const { trackEvent } = useAnalytics();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleRegister({ username, email, password });
    if (success) {
      trackEvent("registration_success", { email, username });
      navigate("/dashboard");
    }
  };

  if (loading) {
    return <Loader text="Registering your account..." />;
  }

  return (
    <main>
      <SEO title="Create Account" description="Join InterviewForge today and start preparing for your dream job with AI-powered interview coaching." />
      <div className="form-container">

        <h1>Register</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              onChange={(e) => {
                setUsername(e.target.value);
              }}
              type="text"
              id="username"
              name="username"
              placeholder="Enter username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              onChange={(e) => {
                setEmail(e.target.value);
              }}
              type="email"
              id="email"
              name="email"
              placeholder="Enter email address"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              onChange={(e) => {
                setPassword(e.target.value);
              }}
              type="password"
              id="password"
              name="password"
              placeholder="Enter password"
            />
          </div>

          <button className="button primary-button">Register</button>
        </form>

        <p>
          Already have an account? <Link to={"/login"}>Login</Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Register;
