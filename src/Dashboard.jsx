import { useEffect, useState } from "react";
import axios from "axios";

const API = `${import.meta.env.VITE_API_URL}/users`;

function Dashboard() {
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [editId, setEditId] = useState(null);

  const loadUsers = async () => {
    try {
      const res = await axios.get(API);

      console.log(res.data);

      setUsers(res.data.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const submit = async () => {
    try {
      if (editId === null) {
        await axios.post(API, form);
      } else {
        await axios.put(`${API}/${editId}`, form);
        setEditId(null);
      }

      setForm({
        name: "",
        email: "",
        password: "",
      });

      loadUsers();
    } catch (error) {
      console.error(error);
    }
  };

  const editUser = (user) => {
    setEditId(user.id);

    setForm({
      name: user.name,
      email: user.email,
      password: user.password,
    });
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      loadUsers();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        width: "700px",
        margin: "30px auto",
        fontFamily: "Arial",
      }}
    >
      <h2>Enter User Details</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
        style={{ width: "100%", padding: "10px" }}
      />

      <br />
      <br />

      <input
        type="email"
        placeholder="Enter Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
        style={{ width: "100%", padding: "10px" }}
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Enter Password"
        value={form.password}
        onChange={(e) =>
          setForm({ ...form, password: e.target.value })
        }
        style={{ width: "100%", padding: "10px" }}
      />

      <br />
      <br />

      <button
        onClick={submit}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        {editId ? "Update User" : "Submit"}
      </button>

      <hr />

      <h2>User List</h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="5" align="center">
                No Users Found
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.password}</td>

                <td>
                  <button onClick={() => editUser(user)}>
                    ✏️
                  </button>
                </td>

                <td>
                  <button
                    onClick={() => deleteUser(user.id)}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;