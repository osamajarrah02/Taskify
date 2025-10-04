import { useState } from "react";
import { register } from "../../Api/Auth/auth";
import { useNavigate } from "react-router-dom";
import styles from "./Register.module.css";

export default function Register() {
  const [form, setForm] = useState({
    FirstName: "",
    LastName: "",
    Email: "",
    Password: "",
    ConfirmPassword: "",
  });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(form);
      alert("Registered successfully ✅. Please confirm your email.");
      navigate("/home");
    } catch (err: any) {
      alert(err.response?.data?.Error || "Registration failed ❌");
    }
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.registerContainer}>
        <h1>Create Email</h1>
        <form onSubmit={handleSubmit} className={styles.registerForm}>
          <div className={styles.formGroup}>
            <input
              type="text"
              name="FirstName"
              value={form.FirstName}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>First Name</label>
          </div>
          <div className={styles.formGroup}>
            <input
              type="text"
              name="LastName"
              value={form.LastName}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Last Name</label>
          </div>
          <div className={styles.formGroup}>
            <input
              type="email"
              name="Email"
              value={form.Email}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Email</label>
          </div>
          <div className={styles.formGroup}>
            <input
              type="password"
              name="Password"
              value={form.Password}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Password</label>
          </div>
          <div className={styles.formGroup}>
            <input
              type="password"
              name="ConfirmPassword"
              value={form.ConfirmPassword}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Confirm Password</label>
          </div>
          <button type="submit">Register</button>
        </form>
        <p>
          Already have an account?{" "}
          <a href="/login" className={styles.loginLink}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
