import { useState } from "react";
import { createUser } from "../services/userService";

export default function UserForm({ onSuccess }) {
  const [user, setUser] = useState({ firstName: "", lastName: "", email: "" });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    createUser(user)
      .then(() => { setUser({ firstName: "", lastName: "", email: "" }); onSuccess(); })
      .catch(err => console.log(err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="firstName" value={user.firstName} onChange={handleChange} placeholder="First Name" />
      <input name="lastName" value={user.lastName} onChange={handleChange} placeholder="Last Name" />
      <input name="email" value={user.email} onChange={handleChange} placeholder="Email" />
      <button type="submit">Add User</button>
    </form>
  );
}
