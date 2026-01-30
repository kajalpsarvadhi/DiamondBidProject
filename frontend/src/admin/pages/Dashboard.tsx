import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getBidsApi, type Bid } from '../../api/admin.bids.api';
import { getUsersApi } from '../../api/admin.users.api';
import { getDiamondsApi } from '../../api/admin.diamonds.api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalBids: 0,
    activeBids: 0,
    closedBids: 0,
    draftBids: 0,
    totalUsers: 0,
    totalDiamonds: 0,
  });
  const [recentBids, setRecentBids] = useState<Bid[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [bids, users, diamonds] = await Promise.all([
          getBidsApi().catch(() => []),
          getUsersApi().catch(() => []),
          getDiamondsApi().catch(() => [])
        ]);

        const now = Date.now();
        const activeBids = bids.filter((bid: any) => {
          const bidData = bid as any;
          return bid.status === 'ACTIVE' && 
                 bidData.start_epoch <= now && 
                 bidData.end_epoch >= now;
        });
        const closedBids = bids.filter((bid: any) => bid.status === 'CLOSED');
        const draftBids = bids.filter((bid: any) => bid.status === 'DRAFT');

        setStats({
          totalBids: bids.length,
          activeBids: activeBids.length,
          closedBids: closedBids.length,
          draftBids: draftBids.length,
          totalUsers: users.length,
          totalDiamonds: diamonds.length,
        });

        // Get recent bids (last 5)
        const sortedBids = [...bids].sort((a: any, b: any) => {
          const aTime = new Date(a.created_at || a.start_time).getTime();
          const bTime = new Date(b.created_at || b.start_time).getTime();
          return bTime - aTime;
        });
        setRecentBids(sortedBids.slice(0, 5));
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatDate = (date: string | number | undefined) => {
    if (!date) return 'N/A';
    try {
      if (typeof date === 'number') {
        return new Date(date).toLocaleString();
      }
      const parsed = new Date(date);
      if (isNaN(parsed.getTime())) {
        return 'Invalid Date';
      }
      return parsed.toLocaleString();
    } catch {
      return 'Invalid Date';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Bids</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalBids}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Bids</p>
              <p className="text-3xl font-bold text-green-600">{stats.activeBids}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Closed Bids</p>
              <p className="text-3xl font-bold text-red-600">{stats.closedBids}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Draft Bids</p>
              <p className="text-3xl font-bold text-gray-600">{stats.draftBids}</p>
            </div>
            <div className="bg-gray-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-purple-600">{stats.totalUsers}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Diamonds</p>
              <p className="text-3xl font-bold text-yellow-600">{stats.totalDiamonds}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => navigate('/admin/bids')}
            className="p-4 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
          >
            <div className="font-semibold">Manage Bids</div>
            <div className="text-sm opacity-90">Create and manage diamond bids</div>
          </button>
          <button
            onClick={() => navigate('/admin/diamonds')}
            className="p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <div className="font-semibold">Manage Diamonds</div>
            <div className="text-sm opacity-90">Add and manage diamonds</div>
          </button>
          <button
            onClick={() => navigate('/admin/users')}
            className="p-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            <div className="font-semibold">Manage Users</div>
            <div className="text-sm opacity-90">View and manage users</div>
          </button>
        </div>
      </div>

      {/* Recent Bids */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Bids</h2>
          <button
            onClick={() => navigate('/admin/bids')}
            className="text-emerald-600 hover:underline text-sm"
          >
            View All →
          </button>
        </div>
        {recentBids.length === 0 ? (
          <p className="text-gray-500">No bids yet</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Diamond</th>
                  <th className="px-4 py-2 text-left">Base Price</th>
                  <th className="px-4 py-2 text-left">Start Time</th>
                  <th className="px-4 py-2 text-left">End Time</th>
                  <th className="px-4 py-2 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentBids.map((bid: any) => {
                  const diamond = bid.Diamond;
                  return (
                    <tr key={bid.id} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-2">
                        {diamond ? (
                          <div>
                            <p className="font-semibold">{diamond.name}</p>
                            <p className="text-sm text-gray-600">{diamond.diamond_code}</p>
                          </div>
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </td>
                      <td className="px-4 py-2">
                        ₹{Number(bid.base_bid_price).toLocaleString()}
                      </td>
                      <td className="px-4 py-2">
                        {formatDate(bid.start_time)}
                      </td>
                      <td className="px-4 py-2">
                        {formatDate(bid.end_time)}
                      </td>
                      <td className="px-4 py-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          bid.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                          bid.status === 'CLOSED' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {bid.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
