import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/authContext';

const links = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/users', label: 'Users' },
  { to: '/admin/diamonds', label: 'Diamonds' },
  { to: '/admin/bids', label: 'Bids' }
];

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 bg-white shadow flex flex-col">
      <div className="p-4 text-xl font-bold border-b">
        Diamond Bidder
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block px-4 py-2 rounded ${
                isActive
                  ? 'bg-emerald-500 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={handleLogout}
        className="m-4 px-4 py-2 bg-red-500 text-white rounded"
      >
        Logout
      </button>
    </aside>
  );
}
