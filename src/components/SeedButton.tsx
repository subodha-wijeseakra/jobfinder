'use client';

import { useState } from 'react';
import { seedDatabase } from '@/app/actions/seed';
import { Button } from '@/components/ui/button';
import { Loader2, Database } from 'lucide-react';

export default function SeedButton() {
    const [loading, setLoading] = useState(false);

    const handleSeed = async () => {
        setLoading(true);
        try {
            await seedDatabase();
            window.location.reload();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-muted/50 rounded-lg border border-dashed">
            <Database className="w-10 h-10 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Jobs Found</h3>
            <p className="text-muted-foreground text-center mb-4 max-w-sm">
                The database appears to be empty. Would you like to seed it with mock internship data?
            </p>
            <Button onClick={handleSeed} disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                Seed Database
            </Button>
        </div>
    );
}
