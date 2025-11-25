import { useState } from "react";
import restaurantApi from "../../api/restaurantApi";
import React from "react";

export default function LoginForm() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const submit = async (e) => {
    e.preventDefault();
    const result = await restaurantApi.login(form);
    console.log("Logged in:", result);
  };

  return (
    <form className="card p-4">
      <h4 className="mb-3">Login</h4>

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

      <button className="btn btn-primary">Login</button>
    </form>
  );
}
