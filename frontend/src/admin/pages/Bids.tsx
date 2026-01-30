import { useEffect, useState } from 'react';
import {
  getBidsApi,
  deleteBidApi,
  getAllBidsForBidApi,
  getHighestBidApi,
  declareBidResultApi,
  getBidResultApi,
  type Bid
} from '../../api/admin.bids.api';
import CreateBidModal from '../components/CreateBidModal';

interface UserBid {
  id: string;
  bid_amount: number;
  bid_epoch: number;
  created_at: string;
  User?: {
    id: string;
    name: string;
    email: string;
  };
}

interface BidResult {
  status: string;
  data?: {
    id: string;
    winner_user_id: string;
    winning_amount: number;
    declared_at: string;
    User?: {
      name: string;
      email: string;
    };
  };
}

export default function Bids() {
  const [bids, setBids] = useState<Bid[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [selectedBidId, setSelectedBidId] = useState<string | null>(null);
  const [allBids, setAllBids] = useState<UserBid[]>([]);
  const [highestBid, setHighestBid] = useState<UserBid | null>(null);
  const [bidResult, setBidResult] = useState<BidResult | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const fetchBids = async () => {
    try {
      setLoading(true);
      const data = await getBidsApi();
      setBids(data);
    } catch {
      alert('Failed to fetch bids');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBids();
  }, []);

  const handleDelete = async (bid: Bid) => {
    if (bid.status !== 'DRAFT') {
      alert('Only DRAFT bids can be deleted');
      return;
    }
    if (!confirm('Delete this bid?')) return;
    try {
      await deleteBidApi(bid.id);
      fetchBids();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete bid');
    }
  };

  const handleViewBids = async (bidId: string) => {
    console.log('Fetching bid details for:', bidId);
    setSelectedBidId(bidId);
    setLoadingDetails(true);
  
    try {
      const allBidsRes = await getAllBidsForBidApi(bidId);
      const highestBidRes = await getHighestBidApi(bidId);
      const bidResultRes = await getBidResultApi(bidId);
  
      setAllBids(allBidsRes || []);          // ✅ FIX
      setHighestBid(highestBidRes || null);  // already correct
      setBidResult(bidResultRes || { status: 'PENDING' });
  
    } catch (err) {
      console.error('View Bids failed:', err);
      alert('Failed to load bid details');
    } finally {
      setLoadingDetails(false);
    }
  };
  
  

  const handleDeclareResult = async (bidId: string) => {
    if (!confirm('Declare result for this bid? This action cannot be undone.')) {
      return;
    }

    try {
      await declareBidResultApi(bidId);
      alert('Result declared successfully!');
      handleViewBids(bidId);
      fetchBids();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to declare result');
    }
  };

  const now = Date.now();

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <p className="text-gray-500">Loading bids...</p>
    </div>
  );

  return (
    <div className="p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Bid Management</h1>
        <button
          onClick={() => setOpen(true)}
          className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 shadow-md"
        >
          + Create Bid
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">Diamond</th>
              <th className="px-6 py-4 text-left">Base Bid Price</th>
              <th className="px-6 py-4 text-left">Start Time</th>
              <th className="px-6 py-4 text-left">End Time</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bids.map(bid => {
              const bidData = bid as any;
              const diamond = bidData.Diamond;
              const canDeclare = bid.status === 'CLOSED' && now >= bidData.end_epoch;
              const hasResult = bidResult?.status === 'DECLARED' && selectedBidId === bid.id;

              return (
                <tr key={bid.id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">
                    {diamond ? (
                      <div>
                        <p className="font-semibold">{diamond.name}</p>
                        <p className="text-sm text-gray-600">{diamond.diamond_code}</p>
                      </div>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    ₹{Number(bid.base_bid_price).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    {bid.start_time && !isNaN(new Date(bid.start_time).getTime())
                      ? new Date(bid.start_time).toLocaleString()
                      : bid.start_epoch && !isNaN(bid.start_epoch)
                        ? new Date(bid.start_epoch).toLocaleString()
                        : 'Invalid Date'}
                  </td>
                  <td className="px-6 py-4">
                    {bid.end_time && !isNaN(new Date(bid.end_time).getTime())
                      ? new Date(bid.end_time).toLocaleString()
                      : bid.end_epoch && !isNaN(bid.end_epoch)
                        ? new Date(bid.end_epoch).toLocaleString()
                        : 'Invalid Date'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      bid.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                      bid.status === 'CLOSED' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {bid.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          console.log("View Bids clicked", bid.id);
                          
                          handleViewBids(bid.id)
                        }}
                          
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm"
                      >
                        View Bids
                      </button>
                      {bid.status === 'DRAFT' && (
                        <button
                          onClick={() => handleDelete(bid)}
                          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                        >
                          Delete
                        </button>
                      )}
                      {canDeclare && !hasResult && (
                        <button
                          onClick={() => handleDeclareResult(bid.id)}
                          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 text-sm"
                        >
                          Declare Result
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedBidId && (
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Bid Details</h2>
            <button
              onClick={() => {
                setSelectedBidId(null);
                setAllBids([]);
                setHighestBid(null);
                setBidResult(null);
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          {loadingDetails ? (
            <p className="text-gray-500">Loading...</p>
          ) : (
            <>
              {highestBid && (
                <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 mb-6">
                  <h3 className="font-bold text-lg mb-2">🏆 Highest Bid</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Amount</p>
                      <p className="text-xl font-bold text-yellow-700">
                        ₹{Number(highestBid.bid_amount).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Bidder</p>
                      <p className="font-semibold">
                        {highestBid.User?.name || 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="text-sm">{highestBid.User?.email || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Placed At</p>
                      <p className="text-sm">
                        {new Date(highestBid.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {bidResult?.status === 'DECLARED' && bidResult.data && (
                <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4 mb-6">
                  <h3 className="font-bold text-lg mb-2">✅ Result Declared</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Winner</p>
                      <p className="font-semibold">
                        {bidResult.data.User?.name || 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="text-sm">{bidResult.data.User?.email || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Winning Amount</p>
                      <p className="text-xl font-bold text-green-700">
                        ₹{Number(bidResult.data.winning_amount).toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Declared At</p>
                      <p className="text-sm">
                        {new Date(bidResult.data.declared_at).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {allBids.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">All Bids ({allBids.length})</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="px-4 py-2 text-left">Bidder</th>
                          <th className="px-4 py-2 text-left">Email</th>
                          <th className="px-4 py-2 text-left">Amount</th>
                          <th className="px-4 py-2 text-left">Placed At</th>
                        </tr>
                      </thead>
                      <tbody>
                        {allBids.map((userBid, index) => (
                          <tr
                            key={userBid.id}
                            className={`border-b ${
                              highestBid?.id === userBid.id ? 'bg-yellow-50' : ''
                            }`}
                          >
                            <td className="px-4 py-2">
                              {userBid.User?.name || 'N/A'}
                              {highestBid?.id === userBid.id && (
                                <span className="ml-2 text-yellow-600">🏆</span>
                              )}
                            </td>
                            <td className="px-4 py-2">{userBid.User?.email || 'N/A'}</td>
                            <td className="px-4 py-2 font-semibold">
                              ₹{Number(userBid.bid_amount).toLocaleString()}
                            </td>
                            <td className="px-4 py-2">
                              {new Date(userBid.created_at).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {allBids.length === 0 && (
                <p className="text-gray-500">No bids placed yet.</p>
              )}
            </>
          )}
        </div>
      )}

      <CreateBidModal
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={fetchBids}
      />
    </div>
  );
}
