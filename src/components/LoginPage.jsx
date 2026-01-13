import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1) Campos obligatorios
    if (!email.trim() || !password.trim()) {
      alert("Todos los campos son obligatorios!");
      return;
    }

    // 2) Password mínimo 6 caracteres
    if (password.length < 6) {
      alert("Tiene que tener minimo 6 caracteres!");
      return;
    }

    alert("La contraseña no coincide!");
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">Login</h2>

      <form onSubmit={handleSubmit} className="col-12 col-md-6 col-lg-5">
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            className="form-control"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            className="form-control"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
