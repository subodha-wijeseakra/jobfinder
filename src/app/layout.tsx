import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
    title: 'JobFinder - Internship Recommendations',
    description: 'Find your perfect internship match.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={cn(inter.className, "min-h-screen bg-background antialiased")}>
                <Navbar />
                <main className="container mx-auto px-4 md:px-8 py-6">
                    {children}
                </main>
            </body>
        </html>
    );
}
