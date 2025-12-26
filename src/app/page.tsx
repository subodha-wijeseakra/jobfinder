import { getUser } from '@/app/actions/user';
import { getMatchingInternships, getBookmarkedJobs } from '@/app/actions/job';
import SkillsForm from '@/components/SkillsForm';
import JobCard from '@/components/JobCard';
import { Badge } from '@/components/ui/badge';
import SeedButton from '@/components/SeedButton';

export default async function Home() {
    const user = await getUser();

    if (!user) {
        return <SkillsForm />;
    }

    // Fetch data in parallel
    const [jobs, bookmarks] = await Promise.all([
        getMatchingInternships(),
        getBookmarkedJobs()
    ]);

    const bookmarkIds = new Set(bookmarks.map((b: any) => b.toString()));

    // Check if real "empty DB" vs "no matches"
    // Since getMatchingInternships returns ALL sorted if user has no user/prefs, 
    // IF jobs is empty, it truly means the DB is empty (or extreme filtering bug, 
    // but current logic is permissive).

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Recommended for You</h1>
                    <p className="text-muted-foreground mt-1">
                        Based on your skills: {user.skills.join(', ')}
                    </p>
                </div>
                <Badge variant="outline" className="text-base px-3 py-1">
                    {jobs.length} Matches Found
                </Badge>
            </div>

            {jobs.length === 0 ? (
                <SeedButton />
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map((job: any) => (
                        <JobCard
                            key={job._id}
                            job={job}
                            isBookmarkedInitially={bookmarkIds.has(job._id.toString())}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
