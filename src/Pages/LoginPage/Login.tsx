import { useState } from "react";
import { login } from "../../Api/Auth/auth";
import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

export default function Login() {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ Email, Password });
      navigate("/home");
    } catch (err: any) {
      alert(err.response?.data?.Error || "Login failed ❌");
    }
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.loginContainer}>
        <h1>Welcome Back</h1>

        <form onSubmit={handleSubmit} className={styles.loginForm}>
          {/* Email */}
          <div className={styles.formGroup}>
            <input
              type="email"
              name="Email"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder=" "
              required
            />
            <label>Email</label>
          </div>

          {/* Password */}
          <div className={styles.formGroup}>
            <input
              type="password"
              name="Password"
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder=" "
              required
            />
            <label>Password</label>
          </div>

          {/* Submit Button */}
          <button type="submit">Login</button>
        </form>

        {/* Register Link */}
        <p>
          Don’t have an account?
          <a href="/register" className={styles.loginLink}>
            Register
          </a>
        </p>
      </div>
    </div>
  );
}
