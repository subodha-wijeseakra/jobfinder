import { getBookmarkedJobs } from '@/app/actions/job';
import { getUser } from '@/app/actions/user';
import JobCard from '@/components/JobCard';
import Internship from '@/models/Internship';
import dbConnect from '@/lib/db';
import { redirect } from 'next/navigation';

export default async function SavedPage() {
    const user = await getUser();

    if (!user) {
        redirect('/');
    }

    await dbConnect();
    // Ensure we get the full internship details
    // The action `getBookmarkedJobs` currently returns just IDs (based on my previous code: `return JSON.parse(JSON.stringify(user.bookmarks || []));`)
    // Wait, my `getBookmarkedJobs` implementation was:
    // `const user = await User.findById(userId).populate('bookmarks').lean();`
    // `return JSON.parse(JSON.stringify(user.bookmarks || []));`
    // So it DOES return the full objects if populated correctly!

    const savedJobs = await getBookmarkedJobs();

    // Create a Set for isBookmarkedInitially (always true here, but consistent interface)
    // Actually since we are in "Saved" page, everything is bookmarked.

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Saved Jobs</h1>
                <p className="text-muted-foreground mt-1">Your bookmarked internships.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedJobs.length > 0 ? (
                    savedJobs.map((job: any) => (
                        <JobCard
                            key={job._id}
                            job={job}
                            isBookmarkedInitially={true}
                        />
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-muted-foreground">
                        You haven't saved any internships yet.
                    </div>
                )}
            </div>
        </div>
    );
}
