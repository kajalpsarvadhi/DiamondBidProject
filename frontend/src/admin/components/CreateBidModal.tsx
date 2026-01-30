import { Dialog } from '@headlessui/react';
import { useForm } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { createBidApi } from '../../api/admin.bids.api';
import { getDiamondsApi, type Diamond } from '../../api/admin.diamonds.api';

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormData {
  diamond_id: string;
  base_bid_price: number;
  start_time: string;
  end_time: string;
}

export default function CreateBidModal({
  open,
  onClose,
  onSuccess
}: Props) {
  const { register, handleSubmit, reset } = useForm<FormData>();
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);

  useEffect(() => {
    getDiamondsApi().then(setDiamonds);
  }, []);

  const onSubmit = async (data: FormData) => {
    try {
      if (
        new Date(data.start_time).getTime() >=
        new Date(data.end_time).getTime()
      ) {
        alert('End time must be after start time');
        return;
      }

      await createBidApi(data);
      reset();
      onSuccess();
      onClose();
    } catch {
      alert('Failed to create bid');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/40" />
      <div className="fixed inset-0 flex items-center justify-center">
        <Dialog.Panel className="bg-white p-6 rounded w-full max-w-md">
          <Dialog.Title className="text-lg font-semibold mb-4">
            Create Bid
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-3"
          >
            <select
              {...register('diamond_id', { required: true })}
              className="border p-2 w-full"
            >
              <option value="">Select Diamond</option>
              {diamonds.map(d => (
                <option key={d.id} value={d.id}>
                  {d.diamond_code} — {d.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              {...register('base_bid_price', {
                required: true,
                valueAsNumber: true
              })}
              placeholder="Base Bid Price"
              className="border p-2 w-full"
            />

            <input
              type="datetime-local"
              {...register('start_time', { required: true })}
              className="border p-2 w-full"
            />

            <input
              type="datetime-local"
              {...register('end_time', { required: true })}
              className="border p-2 w-full"
            />

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 text-white rounded"
              >
                Create
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
