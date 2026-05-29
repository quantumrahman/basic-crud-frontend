import { getUserById } from '@/lib/data';
import { Info } from 'lucide-react';
import Link from 'next/link';

const DetailsPage = async ({ params }) => {
    const param = await params;
    const { data: user } = await getUserById(param.id);
    return (
        <div className='w-full min-h-[calc(100vh-65px)] px-5 flex items-center justify-center'>
            <div className='w-full max-w-[460px] p-5 border border-[#EEEEEE] rounded-2xl'>
                <div className='w-full flex items-center gap-2 mb-5'>
                    <Info size={19} />
                    <h1 className='text-xl font-semibold'>User Details</h1>
                </div>
                <div className='w-full flex flex-col gap-2'>
                    <div className='grid grid-cols-[120px_70px_1fr]'>
                        <p className='text-base text-black font-medium'>
                            Full Name
                        </p>
                        <span className='text-base text-black font-medium'>
                            :
                        </span>
                        <p className='text-base text-black'>{user.name}</p>
                    </div>
                    <div className='grid grid-cols-[120px_70px_1fr]'>
                        <p className='text-base text-black font-medium'>
                            Email
                        </p>
                        <span className='text-base text-black font-medium'>
                            :
                        </span>
                        <p className='text-base text-black'>{user.email}</p>
                    </div>
                    <div className='grid grid-cols-[120px_70px_1fr]'>
                        <p className='text-base text-black font-medium'>
                            University
                        </p>
                        <span className='text-base text-black font-medium'>
                            :
                        </span>
                        <p className='text-base text-black'>
                            {user.university}
                        </p>
                    </div>
                    <div className='grid grid-cols-[120px_70px_1fr]'>
                        <p className='text-base text-black font-medium'>
                            Department
                        </p>
                        <span className='text-base text-black font-medium'>
                            :
                        </span>
                        <p className='text-base text-black'>
                            {user.department}
                        </p>
                    </div>
                    <div className='flex items-center justify-end'>
                        <Link
                            href={'/'}
                            className='w-fit py-1.5 px-4 bg-[#EEEEEE] text-black rounded-full cursor-pointer mt-5 hover:bg-black hover:text-white'
                        >
                            Back to user
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetailsPage;
