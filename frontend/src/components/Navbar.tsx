import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        background: "#eee",
      }}
    >
      <div style={{ display: "flex", gap: "20px" }}>
        <Link to="/dashboard">Dashboard</Link>
        {user?.role === "STAFF" && <Link to="/upload">Upload</Link>}
        {(user?.role === "HOD" || user?.role === "ADMIN") && (
          <Link to="/create-template">Create Template</Link>
        )}
      </div>

      <div>
        Welcome <b>{user?.name}</b> ({user?.role})
      </div>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
