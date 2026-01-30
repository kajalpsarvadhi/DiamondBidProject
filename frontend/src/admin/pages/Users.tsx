import { useEffect, useState } from 'react';
import {
  getUsersApi,
  toggleUserStatusApi,
  deleteUserApi,
  type User
} from '../../api/admin.users.api';
import CreateUserModal from '../components/CreateUserModal';

export default function Users() {
    console.log('Users component rendered');

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [openCreate, setOpenCreate] = useState<boolean>(false);

  // READ — fetch users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsersApi();
      console.log('USERS API RESPONSE:', data);
      setUsers(data);

    } catch (err) {
        console.error('FETCH USERS ERROR:', err);
      alert('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // UPDATE — activate / deactivate
  const handleToggleStatus = async (user: User) => {
    try {
      await toggleUserStatusApi(user.id, !user.is_active);
      fetchUsers();
    } catch {
      alert('Failed to update user status');
    }
  };

  // DELETE — remove user
  const handleDelete = async (userId: string) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this user?'
    );
    if (!confirmed) return;

    try {
      await deleteUserApi(userId);
      fetchUsers();
    } catch {
      alert('Failed to delete user');
    }
  };

  if (loading) {
    return <p className="text-gray-600">Loading users...</p>;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Users</h1>
        <button
          onClick={() => setOpenCreate(true)}
          className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700"
        >
          + Create User
        </button>
      </div>

      {/* Users Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Role</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="text-center p-4 text-gray-500"
                >
                  No users found
                </td>
              </tr>
            )}

            {users.map(user => (
              <tr key={user.id} className="text-center">
                <td className="p-2 border">{user.email}</td>

                <td className="p-2 border">{user.role}</td>

                <td className="p-2 border">
                  <span
                    className={`px-2 py-1 rounded text-xs text-white ${
                      user.is_active
                        ? 'bg-green-500'
                        : 'bg-gray-400'
                    }`}
                  >
                    {user.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>

                <td className="p-2 border space-x-2">
                  {/* UPDATE */}
                  <button
                    onClick={() => handleToggleStatus(user)}
                    className={`px-3 py-1 rounded text-white ${
                      user.is_active
                        ? 'bg-red-500 hover:bg-red-600'
                        : 'bg-emerald-500 hover:bg-emerald-600'
                    }`}
                  >
                    {user.is_active ? 'Deactivate' : 'Activate'}
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-800"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CREATE MODAL */}
      <CreateUserModal
        open={openCreate}
        onClose={() => setOpenCreate(false)}
        onSuccess={fetchUsers}
      />
    </div>
  );
}
