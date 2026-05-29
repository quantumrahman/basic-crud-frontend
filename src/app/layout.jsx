import { Geist } from 'next/font/google';
import './globals.css';
import Header from '@/components/shared/Header/Header';

const geist = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

export const metadata = {
    title: 'Crud Operation - Mern Stack',
    description: 'crud operation with mern stack',
};

const RootLayout = ({ children }) => {
    return (
        <html lang='en' className={`${geist.variable} h-full antialiased`}>
            <body className='w-full min-h-screen'>
                <Header />
                {children}
            </body>
        </html>
    );
};

export default RootLayout;
