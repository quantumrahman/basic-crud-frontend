import { updateUser } from '@/lib/actions';
import { getUserById } from '@/lib/data';
import { SquarePen } from 'lucide-react';
import Link from 'next/link';

const UpdateUser = async ({ params }) => {
    const param = await params;
    const { data: user } = await getUserById(param.id);

    const handleSubmit = async (formData) => {
        'use server'
        await updateUser(user?._id, formData);
    };

    return (
        <div className='w-full min-h-[calc(100vh-65px)] px-5 flex items-center justify-center'>
            <div className='w-full max-w-[450px] p-5 border border-[#EEEEEE] rounded-2xl'>
                <div className='w-full flex items-center gap-2 mb-5'>
                    <SquarePen size={18} />
                    <h1 className='text-xl font-semibold'>Update User</h1>
                </div>
                <form action={handleSubmit} className='space-y-5'>
                    <div className='flex items-center justify-center gap-2'>
                        <input
                            type='text'
                            name='name'
                            placeholder='Enter your name'
                            autoComplete='off'
                            defaultValue={user?.name}
                            className='w-full text-base text-black focus:outline-none placeholder:text-gray-400 border border-[#EEEEEE] rounded-full py-1.5 px-3'
                        />
                        <input
                            type='text'
                            name='email'
                            defaultValue={user?.email}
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
                        defaultValue={user?.university}
                        className='w-full text-base text-black focus:outline-none placeholder:text-gray-400 border border-[#EEEEEE] rounded-full py-1.5 px-3'
                    />
                    <input
                        type='text'
                        name='department'
                        placeholder='Department name'
                        autoComplete='off'
                        defaultValue={user?.department}
                        className='w-full text-base text-black focus:outline-none placeholder:text-gray-400 border border-[#EEEEEE] rounded-full py-1.5 px-3'
                    />
                    <div className='w-full flex items-center justify-end gap-2'>
                        <Link
                            href={'/'}
                            className='py-1.5 px-4 bg-[#EEEEEE] text-black rounded-full cursor-pointer hover:bg-black hover:text-white'
                        >
                            Back to user
                        </Link>
                        <button
                            type='submit'
                            role='button'
                            aria-label='button'
                            className='py-1.5 px-4 bg-black text-white rounded-full cursor-pointer'
                        >
                            Update
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default UpdateUser;
