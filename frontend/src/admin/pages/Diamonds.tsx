import { useEffect, useState } from 'react';
import {
  getDiamondsApi,
  updateDiamondStatusApi,
  type Diamond
} from '../../api/admin.diamonds.api';
import CreateDiamondModal from '../components/CreateDiamondModal';

export default function Diamonds() {
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [selectedDiamond, setSelectedDiamond] =
    useState<Diamond | null>(null);

  // READ — fetch all diamonds
  const fetchDiamonds = async () => {
    try {
      setLoading(true);
      const data = await getDiamondsApi();
      setDiamonds(data);
    } catch (err) {
      alert('Failed to fetch diamonds');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDiamonds();
  }, []);

  // TOGGLE STATUS (activate/deactivate)
  const handleToggleStatus = async (diamondId: string, currentStatus: boolean) => {
    try {
      await updateDiamondStatusApi(diamondId, !currentStatus);
      fetchDiamonds();
    } catch {
      alert('Failed to update diamond status');
    }
  };

  if (loading) {
    return <p className="text-gray-600">Loading diamonds...</p>;
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold">Diamonds</h1>

        <button
          onClick={() => {
            setSelectedDiamond(null);
            setOpenModal(true);
          }}
          className="px-4 py-2 bg-emerald-600 text-white rounded hover:bg-emerald-700"
        >
          + Create Diamond
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Code</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Carat</th>
              <th className="p-2 border">Color</th>
              <th className="p-2 border">Clarity</th>
              <th className="p-2 border">Cut</th>
              <th className="p-2 border">Diamond Base Price</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>

          <tbody>
            {diamonds.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="text-center p-4 text-gray-500"
                >
                  No diamonds found
                </td>
              </tr>
            )}

            {diamonds.map(diamond => (
              <tr
                key={diamond.id}
                className="text-center hover:bg-gray-50"
              >
                <td className="p-2 border">
                  {diamond.diamond_code}
                </td>
                <td className="p-2 border">{diamond.name}</td>
                <td className="p-2 border">
                  {diamond.carat_weight}
                </td>
                <td className="p-2 border">{diamond.color}</td>
                <td className="p-2 border">{diamond.clarity}</td>
                <td className="p-2 border">
                  {diamond.cut.replace('_', ' ')}
                </td>
                <td className="p-2 border">
                  ₹{Number(diamond.base_price).toLocaleString()}
                </td>
                <td className="p-2 border">
                  <span
                    className={`px-2 py-1 rounded text-xs text-white ${
                      diamond.is_active
                        ? 'bg-green-500'
                        : 'bg-gray-400'
                    }`}
                  >
                    {diamond.is_active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="p-2 border space-x-2">
                  {/* EDIT */}
                  <button
                    onClick={() => {
                      setSelectedDiamond(diamond);
                      setOpenModal(true);
                    }}
                    className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Edit
                  </button>

                  {/* TOGGLE STATUS */}
                  <button
                    onClick={() => handleToggleStatus(diamond.id, diamond.is_active)}
                    className={`px-3 py-1 rounded text-white ${
                      diamond.is_active
                        ? 'bg-orange-500 hover:bg-orange-600'
                        : 'bg-green-500 hover:bg-green-600'
                    }`}
                  >
                    {diamond.is_active ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CREATE / EDIT MODAL */}
      <CreateDiamondModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSuccess={fetchDiamonds}
        diamond={selectedDiamond}
      />
    </div>
  );
}
