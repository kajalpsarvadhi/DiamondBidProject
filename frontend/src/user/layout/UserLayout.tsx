import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/authContext';

export default function UserLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      {/* Header */}
      <header className="w-full bg-white shadow">
        <div className="w-full px-8 py-4 flex justify-between items-center">
          <h1 className="font-semibold text-lg">
            Diamond Bidder
          </h1>

          <nav className="flex gap-6 items-center">
            <NavLink
              to="/user"
              className={({ isActive }) =>
                isActive ? 'font-semibold' : ''
              }
            >
              Active Bids
            </NavLink>

            <NavLink
              to="/user/history"
              className={({ isActive }) =>
                isActive ? 'font-semibold' : ''
              }
            >
              My Bids
            </NavLink>

            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="text-red-600"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT — FULL WIDTH */}
      <main className="flex-1 w-full px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
}
