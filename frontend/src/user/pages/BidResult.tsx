import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBidResultApi } from '../../api/user.bids.api';
import { useAuth } from '../../auth/authContext';

interface BidResultData {
  status: string;
  isWinner: boolean;
  result?: {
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

export default function BidResult() {
  const { bidId } = useParams<{ bidId: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [result, setResult] = useState<BidResultData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchResult = async () => {
      try {
        setLoading(true);
        const data = await getBidResultApi(bidId!);
        setResult(data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load result');
      } finally {
        setLoading(false);
      }
    };

    if (bidId) {
      fetchResult();
    }
  }, [bidId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-gray-500">Loading result...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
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

  if (!result || result.status === 'PENDING') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
          <h1 className="text-2xl font-bold mb-4">Result Pending</h1>
          <p className="text-gray-600 mb-4">
            The result for this bid has not been declared yet. Please check back later.
          </p>
          <button
            onClick={() => navigate('/user')}
            className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            Back to Active Bids
          </button>
        </div>
      </div>
    );
  }

  const isWinner = result.isWinner;

  return (
    <div className="max-w-2xl mx-auto p-6">
      <button
        onClick={() => navigate('/user')}
        className="mb-4 text-blue-600 hover:underline flex items-center gap-2"
      >
        ← Back to Active Bids
      </button>

      <div className={`rounded-lg shadow-lg p-8 ${
        isWinner ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-400' : 
        'bg-gradient-to-br from-gray-50 to-red-50 border-2 border-red-300'
      }`}>
        <div className="text-center mb-6">
          {isWinner ? (
            <>
              <div className="text-6xl mb-4">🎉</div>
              <h1 className="text-4xl font-bold text-green-700 mb-2">Congratulations!</h1>
              <p className="text-xl text-green-600">You Won This Bid!</p>
            </>
          ) : (
            <>
              <div className="text-6xl mb-4">😔</div>
              <h1 className="text-4xl font-bold text-red-700 mb-2">Bid Not Won</h1>
              <p className="text-xl text-red-600">Better luck next time!</p>
            </>
          )}
        </div>

        {result.result && (
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Bid Result Details</h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600">Winning Amount:</span>
                <span className="text-2xl font-bold text-emerald-600">
                  ₹{Number(result.result.winning_amount).toLocaleString()}
                </span>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600">Winner:</span>
                <span className="font-semibold">
                  {result.result.User?.name || result.result.User?.email || 'N/A'}
                </span>
              </div>

              {result.result.User?.email && (
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600">Winner Email:</span>
                  <span className="text-sm">{result.result.User.email}</span>
                </div>
              )}

              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">Result Declared At:</span>
                <span className="text-sm">
                  {new Date(result.result.declared_at).toLocaleString()}
                </span>
              </div>
            </div>

            {isWinner && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded">
                <p className="text-green-800 font-semibold">
                  🎊 You are the winner! Please contact the administrator to proceed with the purchase.
                </p>
              </div>
            )}

            {!isWinner && user && result.result.User && (
              <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded">
                <p className="text-gray-700">
                  The bid was won by <strong>{result.result.User.name || result.result.User.email}</strong> with a bid of ₹{Number(result.result.winning_amount).toLocaleString()}.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
