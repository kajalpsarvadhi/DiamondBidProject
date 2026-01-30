import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  placeBidApi, 
  getBidHistoryApi, 
  getUserBidsApi,
  getActiveBidsApi 
} from '../../api/user.bids.api';
import api from '../../api/axios';
import { useCountdown } from '../../hooks/useCountdown';

interface BidHistory {
  id: string;
  bid_amount: number;
  bid_epoch: number;
  created_at: string;
}

interface BidInfo {
  id: string;
  base_bid_price: number;
  start_epoch: number;
  end_epoch: number;
  status: string;
  Diamond?: {
    diamond_code: string;
    name: string;
    carat_weight: number;
    color: string;
    clarity: string;
    cut: string;
    base_price: number;
  };
}

export default function BidDetails() {
  const { bidId } = useParams<{ bidId: string }>();
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');
  const [history, setHistory] = useState<BidHistory[]>([]);
  const [bidInfo, setBidInfo] = useState<BidInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [myBids, setMyBids] = useState<BidHistory[]>([]);

  const now = Date.now();
  const isActive = bidInfo && now >= bidInfo.start_epoch && now <= bidInfo.end_epoch;
  const timeRemaining = bidInfo ? Math.max(0, bidInfo.end_epoch - now) : 0;
  const countdown = useCountdown(timeRemaining);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch active bids to get bid details
        const activeBids = await getActiveBidsApi();
        const bid = activeBids.find(b => b.id === bidId);
        
        if (bid) {
          setBidInfo(bid as any);
        } else {
          // Try to get from admin endpoint if not in active
          try {
            const res = await api.get(`/admin/bids/${bidId}`);
            setBidInfo(res.data);
          } catch {
            setError('Bid not found');
          }
        }

        // Fetch bid history
        try {
          const historyData = await getBidHistoryApi(bidId!);
          setHistory(historyData);
        } catch (err) {
          console.error('Failed to fetch history', err);
        }

        // Fetch user's bids
        try {
          const userBidsData = await getUserBidsApi(bidId!);
          setMyBids(userBidsData);
        } catch (err) {
          console.error('Failed to fetch user bids', err);
        }
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load bid details');
      } finally {
        setLoading(false);
      }
    };

    if (bidId) {
      fetchData();
    }
  }, [bidId]);

  const handlePlaceBid = async () => {
    if (!amount || Number(amount) <= 0) {
      setError('Please enter a valid bid amount');
      return;
    }

    if (bidInfo && Number(amount) < bidInfo.base_bid_price) {
      setError(`Bid amount must be at least ₹${bidInfo.base_bid_price}`);
      return;
    }

    try {
      setSubmitting(true);
      setError('');
      await placeBidApi(bidId!, Number(amount));
      
      // Refresh data
      const historyData = await getBidHistoryApi(bidId!);
      setHistory(historyData);
      const userBidsData = await getUserBidsApi(bidId!);
      setMyBids(userBidsData);
      
      setAmount('');
      alert('Bid placed successfully!');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to place bid');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Loading bid details...</p>
      </div>
    );
  }

  if (error && !bidInfo) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded p-4">
          <p className="text-red-800">{error}</p>
          <button
            onClick={() => navigate('/user')}
            className="mt-4 text-blue-600 hover:underline"
          >
            ← Back to Active Bids
          </button>
        </div>
      </div>
    );
  }

  if (!bidInfo) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <p className="text-gray-500">Bid not found</p>
      </div>
    );
  }

  const currentHighest = myBids.length > 0 
    ? Math.max(...myBids.map(b => Number(b.bid_amount)))
    : null;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <button
        onClick={() => navigate('/user')}
        className="mb-4 text-blue-600 hover:underline flex items-center gap-2"
      >
        ← Back to Active Bids
      </button>

      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <h1 className="text-3xl font-bold mb-4">
          {bidInfo.Diamond?.name || 'Diamond Bid'}
        </h1>

        {bidInfo.Diamond && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 rounded">
            <div>
              <p className="text-sm text-gray-600">Diamond Code</p>
              <p className="font-semibold">{bidInfo.Diamond.diamond_code}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Carat Weight</p>
              <p className="font-semibold">{bidInfo.Diamond.carat_weight} ct</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Color</p>
              <p className="font-semibold">{bidInfo.Diamond.color}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Clarity</p>
              <p className="font-semibold">{bidInfo.Diamond.clarity}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Cut</p>
              <p className="font-semibold">{bidInfo.Diamond.cut}</p>
            </div>
            {/* <div>
              <p className="text-sm text-gray-600">Diamond Base Price</p>
              <p className="font-semibold">₹{Number(bidInfo.Diamond.base_price).toLocaleString()}</p>
            </div> */}
          </div>
        )}

        <div className="border-t pt-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-sm text-gray-600">Base Bid Price</p>
              <p className="text-2xl font-bold text-emerald-600">
                ₹{Number(bidInfo.base_bid_price).toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Status</p>
              <p className={`font-semibold ${
                bidInfo.status === 'ACTIVE' ? 'text-green-600' : 
                bidInfo.status === 'CLOSED' ? 'text-red-600' : 
                'text-gray-600'
              }`}>
                {bidInfo.status}
              </p>
            </div>
          </div>

          {isActive && (
            <div className="bg-yellow-50 border border-yellow-200 rounded p-4 mb-4">
              <p className="text-sm text-yellow-800">
                ⏰ Time Remaining: {countdown}
              </p>
            </div>
          )}

          {currentHighest && (
            <div className="bg-blue-50 border border-blue-200 rounded p-4 mb-4">
              <p className="text-sm text-blue-800">
                Your Current Highest Bid: ₹{Number(currentHighest).toLocaleString()}
              </p>
            </div>
          )}
        </div>
      </div>

      {isActive && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Place Your Bid</h2>
          
          {error && (
            <div className="bg-red-50 border border-red-200 rounded p-3 mb-4">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <div className="flex gap-4">
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError('');
              }}
              placeholder={`Minimum: ₹${Number(bidInfo.base_bid_price).toLocaleString()}`}
              min={bidInfo.base_bid_price}
              step="1000"
              className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              onClick={handlePlaceBid}
              disabled={submitting || !amount}
              className="px-6 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {submitting ? 'Placing...' : 'Place Bid'}
            </button>
          </div>
        </div>
      )}

      {!isActive && (
        <div className="bg-gray-50 border border-gray-200 rounded p-4 mb-6">
          <p className="text-gray-600">
            {now < bidInfo.start_epoch 
              ? 'Bidding has not started yet.' 
              : 'Bidding has ended.'}
          </p>
          <button
            onClick={() => navigate(`/user/bids/${bidId}/result`)}
            className="mt-2 text-blue-600 hover:underline"
          >
            View Result →
          </button>
        </div>
      )}

      {history.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Your Bid History</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Date & Time</th>
                  <th className="px-4 py-2 text-left">Bid Amount</th>
                </tr>
              </thead>
              <tbody>
                {history.map((entry) => (
                  <tr key={entry.id} className="border-b">
                    <td className="px-4 py-2">
                      {new Date(entry.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-2 font-semibold">
                      ₹{Number(entry.bid_amount).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
