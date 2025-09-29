import { useAuth } from "../state/AuthContext.jsx";

export default function Profile() {
  const { user } = useAuth();
  return (
    <div style={{ padding: 16 }}>
      <h2>Profile</h2>
      <p>Name: {user?.name}</p>
      <p>Email: {user?.email}</p>
      <p>Role: {user?.role}</p>
    </div>
  );
}
