import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../services/userService";

export default function UserList() {
  const [users, setUsers] = useState([]);

  const fetchUsers = () => {
    getUsers().then(res => setUsers(res.data)).catch(err => console.log(err));
  };

  const handleDelete = (id) => {
    deleteUser(id).then(() => fetchUsers());
  };

  useEffect(() => { fetchUsers(); }, []);

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map(u => (
          <li key={u.id}>
            {u.firstName} {u.lastName} ({u.email})
            <button onClick={() => handleDelete(u.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
