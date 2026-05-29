'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';

const Header = () => {
    const pathname = usePathname();

    return (
        <div className='w-full px-10'>
            <header className='w-full max-w-[1600px] mx-auto border-b border-[#EEEEEE] py-4 flex items-center justify-between'>
                <div className='w-fit py-1.5 px-3 bg-black rounded-full'>
                    <h3 className='text-sm text-white font-light'>CRUD</h3>
                </div>
                <nav className='flex items-center justify-center gap-3'>
                    <Link
                        href={'/'}
                        className={`text-sm py-1.5 px-3 rounded-full ${pathname === '/' || pathname === '/users/details/:path' ? 'bg-black text-white' : 'bg-[#EEEEEE] text-black'}`}
                    >
                        Users
                    </Link>
                    <Link
                        href={'/create/user'}
                        className={`text-sm py-1.5 px-3 rounded-full ${pathname === '/add/user' ? 'bg-black text-white' : 'bg-[#EEEEEE] text-black'}`}
                    >
                        Create User
                    </Link>
                </nav>
            </header>
        </div>
    );
};

export default Header;
