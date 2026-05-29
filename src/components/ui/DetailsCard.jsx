'use client';

import { Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const DetailsCard = ({ user, deleteUser }) => {
    const router = useRouter();

    const handleDelete = async (id) => {
        await deleteUser(id);
        router.push('/');
    };

    return (
        <div className='w-full max-w-[450px] p-5 border border-[#EEEEEE] rounded-2xl'>
            <div className='w-full flex items-center gap-2 mb-5'>
                <Trash2 size={18} />
                <h1 className='text-xl font-semibold'>Delete User</h1>
            </div>
            <div className='w-full'>
                <p className='text-base text-black'>
                    Are you sure you want to delete{' '}
                    <span className='italic font-semibold'>{user?.name}</span>?
                    This action is permanent and cannot be undone.
                </p>
            </div>
            <div className='w-full flex items-center justify-end gap-2 mt-5'>
                <Link
                    href={'/'}
                    className='py-1.5 px-4 bg-[#EEEEEE] text-black rounded-full cursor-pointer hover:bg-black hover:text-white'
                >
                    Back to user
                </Link>
                <button
                    onClick={() => handleDelete(user._id)}
                    type='button'
                    role='button'
                    aria-label='button'
                    className='py-1.5 px-4 bg-black text-white rounded-full cursor-pointer'
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default DetailsCard;
