import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/Mockapi";
import Button from "../components/Button";
import Modal from "../components/Modal";
import UserModal from "../pages/usermodal";
import Tag from "../components/Tag";

export default function UserListPage() {
  const [users, setUsers] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [viewUser, setViewUser] = useState(null);
  const [message, setMessage] = useState("");

  const fetchUsers = async () => {
    const res = await getUsers();
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (e) {
      alert("Error deleting user");
    }
  };

  const handleUserSave = () => {
    setModalOpen(false);
    fetchUsers();
    setMessage("✅ User added successfully!");
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-3">
        <h1 className="text-2xl font-semibold text-gray-800">Users & Profile</h1>
        <Button
          onClick={() => {
            setEditingUser(null);
            setModalOpen(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          + New User
        </Button>
      </div>

      {/* Success message */}
      {message && (
        <div className="mb-4 text-green-600 font-medium bg-green-50 border border-green-300 p-3 rounded-md">
          {message}
        </div>
      )}

      {/* User Table */}
      <div className="overflow-x-auto shadow-md rounded-lg">
        <table className="min-w-full divide-y divide-gray-200 bg-white">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left text-gray-700 font-medium">User Name</th>
              <th className="px-4 py-2 text-left text-gray-700 font-medium">User Code</th>
              <th className="px-4 py-2 text-left text-gray-700 font-medium">Countries</th>
              <th className="px-4 py-2 text-center text-gray-700 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-gray-50 transition">
                <td className="px-4 py-2">{u.name}</td>
                <td className="px-4 py-2">{u.code || "-"}</td>
                <td className="px-4 py-2 flex flex-wrap gap-1">
                  {u.countries.map((c) => (
                    <Tag key={c} label={c} />
                  ))}
                </td>
                <td className="px-4 py-2 text-center space-x-2">
                  <Button
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800"
                    onClick={() => setViewUser(u)}
                  >
                    View
                  </Button>
                  <Button
                    className="bg-yellow-300 hover:bg-yellow-500 text-black"
                    onClick={() => {
                      setEditingUser(u);
                      setModalOpen(true);
                    }}
                  >
                    Edit
                  </Button>
                  <Button
                    className="bg-red-300 hover:bg-red-500 text-black"
                    onClick={() => handleDelete(u.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit User Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)}>
        <UserModal
          user={editingUser}
          onClose={() => setModalOpen(false)}
          onSave={handleUserSave}
        />
      </Modal>

      {/* View User Modal (Read-only) */}
      <Modal isOpen={!!viewUser} onClose={() => setViewUser(null)}>
        {viewUser && (
          <div className="p-4 space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">
              User Details
            </h2>
            <div>
              <p>
                <span className="font-medium">Name:</span> {viewUser.name}
              </p>
              <p>
                <span className="font-medium">Code:</span> {viewUser.code || "-"}
              </p>
              <p>
                <span className="font-medium">Countries:</span>{" "}
                {viewUser.countries.join(", ")}
              </p>
            </div>
            <div className="flex justify-end space-x-2 mt-4">
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white"
                onClick={() => {
                  setEditingUser(viewUser);
                  setViewUser(null);
                  setModalOpen(true);
                }}
              >
                Edit
              </Button>
              <Button
                className="bg-gray-300 hover:bg-gray-400 text-gray-800"
                onClick={() => setViewUser(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
