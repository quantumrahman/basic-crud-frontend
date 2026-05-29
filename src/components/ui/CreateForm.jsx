'use client';

import { Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';

const CreateForm = ({ createUser }) => {
    const router = useRouter();

    const handleUser = () => {
        router.push('/');
    };

    return (
        <div className='w-full max-w-[450px] p-5 border border-[#EEEEEE] rounded-2xl'>
            <div className='w-full flex items-center gap-2 mb-5'>
                <Plus size={24} />
                <h1 className='text-xl font-semibold'>Add User</h1>
            </div>
            <form action={createUser} className='space-y-5'>
                <div className='flex items-center justify-center gap-4'>
                    <input
                        type='text'
                        name='name'
                        placeholder='Enter your name'
                        autoComplete='off'
                        className='w-full text-base text-black focus:outline-none placeholder:text-gray-400 border border-[#EEEEEE] rounded-full py-1.5 px-3'
                    />
                    <input
                        type='text'
                        name='email'
                        placeholder='Enter your email'
                        autoComplete='off'
                        className='w-full text-base text-black focus:outline-none placeholder:text-gray-400 border border-[#EEEEEE] rounded-full py-1.5 px-3'
                    />
                </div>
                <input
                    type='text'
                    name='university'
                    placeholder='University name'
                    autoComplete='off'
                    className='w-full text-base text-black focus:outline-none placeholder:text-gray-400 border border-[#EEEEEE] rounded-full py-1.5 px-3'
                />
                <input
                    type='text'
                    name='department'
                    placeholder='Department name'
                    autoComplete='off'
                    className='w-full text-base text-black focus:outline-none placeholder:text-gray-400 border border-[#EEEEEE] rounded-full py-1.5 px-3'
                />
                <div className='w-full flex items-center justify-end gap-4'>
                    <button
                        type='button'
                        role='button'
                        aria-label='button'
                        className='py-1.5 px-4 bg-[#EEEEEE] text-black rounded-full cursor-pointer hover:bg-black hover:text-white'
                    >
                        Back to user
                    </button>
                    <button
                        onClick={handleUser}
                        type='submit'
                        role='button'
                        aria-label='button'
                        className='py-1.5 px-4 bg-black text-white rounded-full cursor-pointer'
                    >
                        Add
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateForm;
