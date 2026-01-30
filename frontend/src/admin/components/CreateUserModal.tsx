import { Dialog } from '@headlessui/react';
import { useForm } from 'react-hook-form';
import { createUserApi } from '../../api/admin.users.api';

interface Props {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

interface FormData {
    name: string;
    email: string;
    password: string;
    role: 'ADMIN' | 'USER';
}

export default function CreateUserModal({
    open,
    onClose,
    onSuccess
}: Props) {
    const { register, handleSubmit, reset } = useForm<FormData>();

    const onSubmit = async (data: FormData) => {
        try {
            await createUserApi(data);
            reset();
            onSuccess();
            onClose();
        } catch (err: any) {
            console.error('CREATE USER ERROR:', err.response || err);
            alert(
                err.response?.data?.message ||
                JSON.stringify(err.response?.data) ||
                'Create user failed'
            );
        }
    };

    return (
        <Dialog open={open} onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-black/30" />

            <div className="fixed inset-0 flex items-center justify-center">
                <Dialog.Panel className="bg-white p-6 rounded w-96">
                    <Dialog.Title className="text-lg font-semibold mb-4">
                        Create User
                    </Dialog.Title>

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                    >
                        <input
                            {...register('name', { required: true })}
                            placeholder="Full Name"
                            className="border p-2 w-full"
                        />
                        <input
                            {...register('email', { required: true })}
                            placeholder="Email"
                            className="border p-2 w-full"
                        />

                        <input
                            {...register('password', { required: true })}
                            type="password"
                            placeholder="Password"
                            className="border p-2 w-full"
                        />

                        <select
                            {...register('role')}
                            className="border p-2 w-full"
                        >
                            <option value="USER">User</option>
                            <option value="ADMIN">Admin</option>
                        </select>

                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 border rounded"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-emerald-500 text-white rounded"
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
