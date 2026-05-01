import React, { useState } from "react";
import { useNavigate, Link } from "react-router";
import Loader from "../../../components/Loader";
import "../auth.form.scss";
import { useAuth } from "../hooks/useAuth";
import { useAnalytics } from "../../../hooks/useAnalytics";
import SEO from "../../../components/SEO";

const Login = () => {
  const { loading, handleLogin } = useAuth();
  const { trackEvent } = useAnalytics();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleLogin({ email, password });
    if (success) {
      trackEvent("login_success", { email });
      navigate("/dashboard");
    }
  };

  if (loading) {
    return <Loader text="Logging you in..." />;
  }

  return (
    <main>
      <SEO title="Login" description="Sign in to your InterviewForge account to access your interview reports and tailored resumes." />
      <div className="form-container">
        <h1>Login</h1>
        <form onSubmit={handleSubmit}>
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
          <button className="button primary-button">Login</button>
        </form>
        <p>
          Don't have an account? <Link to={"/register"}>Register</Link>{" "}
        </p>
      </div>
    </main>
  );
};

export default Login;