import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getActiveBidsApi, type ActiveBid } from '../../api/user.bids.api';

export default function ActiveBids() {
  const [bids, setBids] = useState<ActiveBid[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBids = async () => {
      try {
        const data = await getActiveBidsApi();
        setBids(data);
      } catch (err) {
        console.error('Failed to load active bids', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBids();
  }, []);

  if (loading) {
    return <p>Loading active bids...</p>;
  }

  if (bids.length === 0) {
    return (
      <p className="text-gray-500">
        No active bids available right now.
      </p>
    );
  }

  return (
    <div className="w-full">
      <h1 className="text-2xl font-semibold mb-6">
        Active Bids
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bids.map(bid => (
          <div
            key={bid.id}
            onClick={() => navigate(`/user/bids/${bid.id}`)}
            className="bg-white p-5 rounded shadow hover:shadow-lg cursor-pointer"
          >
            <h2 className="font-semibold text-lg mb-2">
              {(bid as any).Diamond
                ? `${(bid as any).Diamond.diamond_code} — ${(bid as any).Diamond.name}`
                : 'Diamond info missing'}
            </h2>

            <p className="text-sm text-gray-600">
              Base Bid: ₹{bid.base_bid_price}
            </p>

            <p className="text-sm text-gray-600">
              Ends at:{' '}
              {bid.end_epoch && !isNaN(bid.end_epoch) 
                ? new Date(bid.end_epoch).toLocaleString() 
                : bid.end_time 
                  ? new Date(bid.end_time).toLocaleString() 
                  : 'N/A'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
