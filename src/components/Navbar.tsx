import Link from 'next/link';
import { Button } from './ui/button';
import { Briefcase, Bookmark } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center justify-between mx-auto px-4 md:px-8">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <Briefcase className="h-6 w-6 text-primary" />
                    <span>JobFinder</span>
                </Link>
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Button variant="ghost">Find Jobs</Button>
                    </Link>
                    <Link href="/saved">
                        <Button variant="ghost" className="gap-2">
                            <Bookmark className="h-4 w-4" />
                            Saved
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
