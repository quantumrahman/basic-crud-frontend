import { getUsers } from '@/lib/data';
import { Info, Pencil, Trash2 } from 'lucide-react';
import Link from 'next/link';

const HomePage = async () => {
    const { data: users } = await getUsers();

    return (
        <div className='w-full min-h-[calc(100vh-65px)] px-10'>
            <div className='w-full max-w-[1600px] mx-auto pt-8'>
                <div className='w-full mb-8'>
                    <h1 className='text-2xl font-semibold'>User management</h1>
                </div>
                <div className='w-full overflow-x-hidden overflow-y-auto max-h-[500px] rounded-2xl border border-[#EEEEEE]'>
                    <table className='w-full border-collapse'>
                        <thead className='bg-[#EEEEEE] text-black'>
                            <tr>
                                <th className='px-4 py-3 text-left font-medium border-b border-[#EEEEEE]'>
                                    #
                                </th>
                                <th className='px-4 py-3 text-left font-medium border-b border-[#EEEEEE]'>
                                    Name
                                </th>
                                <th className='px-4 py-3 text-left font-medium border-b border-[#EEEEEE]'>
                                    Email
                                </th>
                                <th className='px-4 py-3 text-left font-medium border-b border-[#EEEEEE]'>
                                    University
                                </th>
                                <th className='px-4 py-3 text-left font-medium border-b border-[#EEEEEE]'>
                                    Department
                                </th>
                                <th className='px-4 py-3 text-left font-medium border-b border-[#EEEEEE]'>
                                    Date
                                </th>
                                <th className='px-4 py-3 text-left font-medium border-b border-[#EEEEEE]'>
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((user, idx) => (
                                <tr
                                    key={user._id}
                                    className='border-b border-[#EEEEEE] last:border-b-0'
                                >
                                    <td className='px-4 py-3 text-black'>
                                        {idx + 1}
                                    </td>
                                    <td className='px-4 py-3 text-black'>
                                        {user.name}
                                    </td>
                                    <td className='px-4 py-3 text-black'>
                                        {user.email}
                                    </td>
                                    <td className='px-4 py-3 text-black'>
                                        {user.university}
                                    </td>
                                    <td className='px-4 py-3 text-black'>
                                        {user.department}
                                    </td>
                                    <td className='px-4 py-3 text-black'>
                                        2024-01-01
                                    </td>
                                    <td className='px-4 py-3 text-black'>
                                        <div className='flex gap-2'>
                                            <Link
                                                href={`/update/user/${user._id}`}
                                                className='border border-[#EEEEEE] p-2 rounded-full text-black hover:bg-black hover:border-black hover:text-white'
                                            >
                                                <Pencil size={16} />
                                            </Link>
                                            <Link
                                                href={`/users/details/${user._id}`}
                                                className='border border-[#EEEEEE] p-2 rounded-full text-black hover:bg-black hover:border-black hover:text-white'
                                            >
                                                <Info size={17} />
                                            </Link>
                                            <Link
                                                href={`/delete/${user._id}`}
                                                className='border border-[#EEEEEE] p-2 rounded-full text-black hover:bg-black hover:border-black hover:text-white'
                                            >
                                                <Trash2 size={17} />
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
