import { useState } from "react";
import restaurantApi from "../../api/restaurantApi";
import React from "react";

export default function RegisterForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    const result = await restaurantApi.register(form);
    console.log("Registered:", result);
  };

  return (
    <form className="card p-4">
      <h4 className="mb-3">Register</h4>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          className="form-control"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input
          className="form-control"
          type="password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Confirm Password</label>
        <input
          className="form-control"
          type="password"
          value={form.confirmPassword}
          onChange={(e) =>
            setForm({ ...form, confirmPassword: e.target.value })
          }
          required
        />
      </div>

      <button className="btn btn-success">Register</button>
    </form>
  );
}
