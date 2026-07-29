import { useEffect, useState } from "react";
import { getUsersApi, createUserApi, updateUserApi, deleteUserApi } from "../../api/users.api";
import type { User, UserRole } from "../../api/users.api";
import { getRole } from "../../api/profile.api";


const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const [authRole, setAuthRole] = useState("");

  // table state
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<UserRole | "">("");
  //const [sortBy, setSortBy] = useState<"name" | "email">("name");
  const [sort, setSortOrder] = useState<"asc" | "desc">("asc");
  const [total, setTotal] = useState(0);
  const totalPages = Math.ceil(total / limit);
  // form state
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user" as UserRole,
    isActive: true || false
  });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsersApi({
        page,
        limit,
        search,
        role,
        sort
      });
      setUsers(res.data.data);
      setTotal(res.data.total);
    } finally {
      setLoading(false);
    }


  };

  useEffect(() => {

    const fetchRole = async () => {
      const userRole = await getRole();
      setAuthRole(userRole);
    };

    fetchRole();

    fetchUsers();
  }, [page, limit, search, role, sort]);

  // FORM SUBMIT (ADD / UPDATE SAME LOGIC)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) return;

    if (editingUser) {
      const editdata = await updateUserApi(editingUser._id, form);
      window.alert(editdata.data.message)
    } else {
      const newdata = await createUserApi(form);
      window.alert(newdata.data.message)
    }

    resetForm();
    fetchUsers();
  };

  const resetForm = () => {
    setEditingUser(null);
    setForm({ name: "", email: "", role: "user", password: "", isActive: true });
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    setForm({
      name: user.name,
      email: user.email,
      password: "",
      role: user.role,
      isActive: true
    });
  };

  const handleDelete = async (user: any) => {

    const ok = window.confirm("Are you sure you want to delete this user?");
    if (!ok) return;

    try {
      await deleteUserApi(user._id);

      // If last record in page deleted → go back one page
      if (users.length === 1 && page > 1) {
        setPage((p) => p - 1);
      } else {
        fetchUsers();
      }
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-semibold">Users Management</h1>

      {/* FORM CARD */}
      <div className="bg-white p-6 rounded-xl shadow">



        {authRole === "admin" && (
          <h2 className="text-lg font-medium mb-4">
            {editingUser ? "Update User" : "Add User"}
          </h2>
        )}


        {authRole === "admin" && (

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              className="input border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />

            <input
              className="input border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Email"
              value={form.email}
              type="email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />

            <input
              className="input border rounded px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />

            <select
              className="input border rounded px-3 py-2"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value as UserRole })
              }
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>


            <button
              type="submit"
              className="darkButton bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              {editingUser ? "Update" : "Create"}
            </button>

            {editingUser && (
              <button
                type="button"
                onClick={resetForm}
                className="lightButton border px-4 py-2 rounded"
              >
                Cancel
              </button>
            )}

          </form>

        )}
      </div>

      {/* FILTER BAR */}
      <div className="bg-white p-4 rounded-xl shadow flex flex-wrap gap-4 items-center">
        <input
          className="input border rounded px-3 py-2 w-64"
          placeholder="Search name or email"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />

        <select
          className="input border rounded px-3 py-2"
          value={role}
          onChange={(e) => {
            setPage(1);
            setRole(e.target.value as UserRole | "");
          }}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>

        <select
          className="input border rounded px-3 py-2"
          value={limit}
          onChange={(e) => setLimit(+e.target.value)}
        >
          <option value={5}>5 </option>
          <option value={10}>10 </option>
          <option value={20}>20 </option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-gray-50">
            <tr>
              <th
                className="text-left px-4 py-3 cursor-pointer"
                onClick={() => {
                  //setSortBy("name");
                  setSortOrder(sort === "asc" ? "desc" : "asc");
                }}
              >
                Name ⬍
              </th>
              <th
                className="text-left px-4 py-3 cursor-pointer"
                onClick={() => {
                  //setSortBy("email");
                  setSortOrder(sort === "asc" ? "desc" : "asc");
                }}
              >
                Email ⬍
              </th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Active</th>
              {authRole === "admin" && (
                <th className="px-4 py-3">Action</th>
              )}
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                  Loading users...
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                  No users found
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u._id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3">{u.name}</td>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 text-sm rounded ${u.role === "admin"
                        ? "bg-red-100 text-red-700"
                        : "bg-green-100 text-green-700"
                        }`}
                    >
                      {u.role}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${u.isActive ? "bg-green-500" : "bg-red-500"
                          }`}
                      ></span>

                      <span
                        className={`font-medium ${u.isActive ? "text-green-700" : "text-red-700"
                          }`}
                      >
                        {u.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </td>
                  {authRole === "admin" && (
                    <td className="px-4 py-3">
                      <button
                        onClick={() => handleEdit(u)}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(u)}
                        className="errorButton text-blue-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>

              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex items-center gap-3">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="successButton px-3 py-1 border rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span>Page {page}</span>

        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="successButton px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next
        </button>
      </div>
    </div>

  );
};

export default Users;
