import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";

const AUTH_KEY = "taller_auth_activo";
const ITEMS_KEY = "taller_productos_tareas";

function Login({ onLoginSuccess }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!correo.trim() || !password.trim()) {
      setError("Debes ingresar tu correo y contraseña.");
      return;
    }
    if (password !== "123456") {
      setError("Contraseña incorrecta. Verifica tus datos e intenta de nuevo.");
      return;
    }
    setError("");
    localStorage.setItem(AUTH_KEY, "true");
    onLoginSuccess(true);
    navigate("/panel", { replace: true });
  };

  return (
    <main
      style={{
        maxWidth: 420,
        margin: "4rem auto",
        padding: "1.5rem",
        fontFamily: "sans-serif",
      }}
    >
      <h1>Iniciar Sesión</h1>
      <form
        onSubmit={handleSubmit}
        style={{ display: "grid", gap: "0.85rem", marginTop: "1.25rem" }}
      >
        <label style={{ display: "grid", gap: "0.3rem" }}>
          Correo
          <input
            type="email"
            aria-label="Correo"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder="usuario@correo.com"
            style={{ padding: "0.55rem" }}
          />
        </label>

        <label style={{ display: "grid", gap: "0.3rem" }}>
          Contraseña
          <input
            type="password"
            aria-label="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Ingresa tu contraseña"
            style={{ padding: "0.55rem" }}
          />
        </label>

        {error && (
          <div
            role="alert"
            style={{
              color: "#b91c1c",
              background: "#fee2e2",
              padding: "0.6rem",
              borderRadius: 6,
            }}
          >
            {error}
          </div>
        )}

        <button type="submit" style={{ padding: "0.65rem", cursor: "pointer" }}>
          Ingresar
        </button>
      </form>
    </main>
  );
}

function Panel({ onLogout }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(ITEMS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [nombre, setNombre] = useState("");
  const [detalle, setDetalle] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  }, [items]);

  const handleCreate = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !detalle.trim()) return;
    const nuevo = {
      id: Date.now(),
      nombre: nombre.trim(),
      detalle: detalle.trim(),
    };
    setItems((prev) => [...prev, nuevo]);
    setNombre("");
    setDetalle("");
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    onLogout(false);
    navigate("/login", { replace: true });
  };

  return (
    <main
      style={{
        maxWidth: 660,
        margin: "2.5rem auto",
        padding: "1.5rem",
        fontFamily: "sans-serif",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1>Panel Principal</h1>
        <button
          type="button"
          onClick={handleLogout}
          style={{ padding: "0.5rem 0.9rem", cursor: "pointer" }}
        >
          Cerrar Sesión
        </button>
      </header>

      <form
        onSubmit={handleCreate}
        style={{
          display: "flex",
          gap: "0.5rem",
          margin: "1.5rem 0",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          aria-label="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Nombre del producto o tarea"
          style={{ flex: 1, minWidth: 180, padding: "0.55rem" }}
        />
        <input
          type="text"
          aria-label="Precio o descripción"
          value={detalle}
          onChange={(e) => setDetalle(e.target.value)}
          placeholder="Precio o descripción"
          style={{ flex: 1, minWidth: 180, padding: "0.55rem" }}
        />
        <button
          type="submit"
          style={{ padding: "0.55rem 1rem", cursor: "pointer" }}
        >
          Agregar
        </button>
      </form>

      {items.length === 0 ? (
        <p style={{ color: "#666" }}>Aún no hay elementos registrados.</p>
      ) : (
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            display: "grid",
            gap: "0.55rem",
          }}
        >
          {items.map((item) => (
            <li
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.7rem 0.9rem",
                border: "1px solid #d4d4d8",
                borderRadius: 6,
              }}
            >
              <span>
                <strong>{item.nombre}</strong> — {item.detalle}
              </span>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                style={{ cursor: "pointer" }}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

function RutaProtegida({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem(AUTH_KEY) === "true",
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate to={isAuthenticated ? "/panel" : "/login"} replace />
          }
        />
        <Route
          path="/login"
          element={<Login onLoginSuccess={setIsAuthenticated} />}
        />
        <Route
          path="/panel"
          element={
            <RutaProtegida isAuthenticated={isAuthenticated}>
              <Panel onLogout={setIsAuthenticated} />
            </RutaProtegida>
          }
        />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
