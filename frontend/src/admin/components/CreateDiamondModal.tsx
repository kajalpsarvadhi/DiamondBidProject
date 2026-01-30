import { Dialog } from '@headlessui/react';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import {
  createDiamondApi,
  type Diamond
} from '../../api/admin.diamonds.api';

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  diamond?: Diamond | null;
}

/**
 * This interface EXACTLY matches the backend Diamond model
 */
interface FormData {
  diamond_code: string;
  name: string;
  carat_weight: number;
  color: 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J';
  clarity: 'IF' | 'VVS1' | 'VVS2' | 'VS1' | 'VS2' | 'SI1' | 'SI2';
  cut: 'EXCELLENT' | 'VERY_GOOD' | 'GOOD' | 'FAIR';
  base_price: number;
}

export default function CreateDiamondModal({
  open,
  onClose,
  onSuccess,
  diamond
}: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting }
  } = useForm<FormData>();

  /**
   * When editing → preload form with existing diamond values
   */
  useEffect(() => {
    if (diamond) {
      reset({
        diamond_code: diamond.diamond_code,
        name: diamond.name,
        carat_weight: Number(diamond.carat_weight),
        color: diamond.color,
        clarity: diamond.clarity,
        cut: diamond.cut,
        base_price: Number(diamond.base_price)
      });
    } else {
      reset();
    }
  }, [diamond, reset]);

  const onSubmit = async (data: FormData) => {
    try {
      // Backend only supports creating diamonds, not updating
      if (diamond) {
        alert('Diamond editing is not supported. Please create a new diamond.');
        return;
      }
      
      await createDiamondApi(data);
      onSuccess();
      onClose();
      reset();
    } catch (err: any) {
      alert(
        err.response?.data?.message ||
          'Failed to save diamond'
      );
    }
  };

  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40" />

      <div className="fixed inset-0 flex items-center justify-center">
        <Dialog.Panel className="bg-white w-full max-w-lg rounded p-6 shadow">
          <Dialog.Title className="text-lg font-semibold mb-4">
            {diamond ? 'Edit Diamond' : 'Create Diamond'}
          </Dialog.Title>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-3"
          >
            {/* Diamond Code */}
            <input
              {...register('diamond_code', { required: true })}
              placeholder="Diamond Code"
              className="border p-2 w-full rounded"
              disabled={!!diamond}
            />

            {/* Name */}
            <input
              {...register('name', { required: true })}
              placeholder="Name"
              className="border p-2 w-full rounded"
            />

            {/* Carat Weight */}
            <input
              type="number"
              step="0.01"
              {...register('carat_weight', {
                required: true,
                valueAsNumber: true
              })}
              placeholder="Carat Weight"
              className="border p-2 w-full rounded"
            />

            {/* Color */}
            <select
              {...register('color', { required: true })}
              className="border p-2 w-full rounded"
            >
              {['D', 'E', 'F', 'G', 'H', 'I', 'J'].map(c => (
                <option key={c} value={c}>
                  Color {c}
                </option>
              ))}
            </select>

            {/* Clarity */}
            <select
              {...register('clarity', { required: true })}
              className="border p-2 w-full rounded"
            >
              {[
                'IF',
                'VVS1',
                'VVS2',
                'VS1',
                'VS2',
                'SI1',
                'SI2'
              ].map(c => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Cut */}
            <select
              {...register('cut', { required: true })}
              className="border p-2 w-full rounded"
            >
              {['EXCELLENT', 'VERY_GOOD', 'GOOD', 'FAIR'].map(c => (
                <option key={c} value={c}>
                  {c.replace('_', ' ')}
                </option>
              ))}
            </select>

            {/* Base Price */}
            <input
              type="number"
              {...register('base_price', {
                required: true,
                valueAsNumber: true
              })}
              placeholder="Base Price"
              className="border p-2 w-full rounded"
            />

            {/* Actions */}
            <div className="flex justify-end gap-2 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded"
                disabled={isSubmitting}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-4 py-2 bg-emerald-600 text-white rounded"
                disabled={isSubmitting}
              >
                {diamond ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
