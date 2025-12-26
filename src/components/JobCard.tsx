'use client';

import { IInternship } from '@/models/Internship';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Bookmark, MapPin, Building2, Briefcase } from 'lucide-react';
import { toggleBookmark } from '@/app/actions/job';
import { useState } from 'react';
import { cn } from '@/lib/utils';

// Extending IInternship to include the dynamically added score property
interface JobCardProps {
    job: IInternship & { score?: number, matchCount: number };
    isBookmarkedInitially: boolean;
}

export default function JobCard({ job, isBookmarkedInitially }: JobCardProps) {
    const [isBookmarked, setIsBookmarked] = useState(isBookmarkedInitially);
    const [isLoading, setIsLoading] = useState(false);

    const handleBookmark = async () => {
        setIsLoading(true);
        // Optimistic update
        const previousState = isBookmarked;
        setIsBookmarked(!isBookmarked);

        try {
            await toggleBookmark(job._id as string);
        } catch (error) {
            console.error(error);
            setIsBookmarked(previousState); // Revert on error
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Card className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                <div className="space-y-1">
                    <CardTitle className="text-xl line-clamp-1">{job.title}</CardTitle>
                    <div className="flex items-center text-sm text-muted-foreground gap-2">
                        <Building2 className="w-4 h-4" />
                        <span className="font-medium">{job.company}</span>
                    </div>
                </div>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleBookmark}
                    disabled={isLoading}
                    className={cn(isBookmarked ? "text-primary" : "text-muted-foreground")}
                >
                    <Bookmark className={cn("w-5 h-5", isBookmarked && "fill-current")} />
                </Button>
            </CardHeader>
            <CardContent className="space-y-4 mt-2">
                <div className="flex gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location} ({job.type})
                    </div>
                    <div className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {job.role}
                    </div>
                </div>

                <p className="text-sm line-clamp-2">{job.description}</p>

                <div className="flex flex-wrap gap-2">
                    {job.skillsRequired.map(skill => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                        </Badge>
                    ))}
                </div>

                {job.score !== undefined && job.score > 0 && (
                    <div className="mt-2">
                        <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                            {job.matchCount} Skills Match
                        </Badge>
                    </div>
                )}

            </CardContent>
            <CardFooter>
                <Button className="w-full" variant="outline">View Details</Button>
            </CardFooter>
        </Card>
    );
}
