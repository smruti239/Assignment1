import AdminPanel from "./AdminPanel";

function UserGateway() {
  const user = {
    name: "Alex",
    role: "admin",
    status: "active"
  };
  if (user.status === "suspended") {
    return <h2> Contact Support</h2>;
  }
  if (user.role === "admin") {
    return <AdminPanel />;
  }
  return <h2>Welcome {user.name}</h2>;
}

export default UserGateway;