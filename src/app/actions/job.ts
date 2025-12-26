'use server';

import dbConnect from '@/lib/db';
import Internship, { IInternship } from '@/models/Internship';
import User from '@/models/User';
import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';

export async function getMatchingInternships() {
    await dbConnect();
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    let allInternships = await Internship.find({}).lean();

    if (!userId) {
        // Return all if no user, maybe sorted by date
        return JSON.parse(JSON.stringify(allInternships)); // Simple serialization
    }

    const user = await User.findById(userId).lean();
    if (!user) {
        return JSON.parse(JSON.stringify(allInternships));
    }

    // Simple Matching Algorithm
    // Score = (Number of matching skills) + (Bonus for Role match)
    const scoredInternships = allInternships.map((job: any) => {
        let score = 0;

        // Skill Overlap
        const userSkills = new Set(user.skills.map((s: string) => s.toLowerCase().trim()));
        const jobSkills = job.skillsRequired.map((s: string) => s.toLowerCase().trim());

        const matches = jobSkills.filter((s: string) => userSkills.has(s));
        score += matches.length;

        // Role Bonus
        if (user.preferredRole && job.role.toLowerCase().includes(user.preferredRole.toLowerCase())) {
            score += 2;
        }

        return { ...job, score, matchCount: matches.length };
    });

    // Sort by score descending
    scoredInternships.sort((a, b) => b.score - a.score);

    return JSON.parse(JSON.stringify(scoredInternships));
}

export async function toggleBookmark(internshipId: string) {
    await dbConnect();
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    if (!userId) throw new Error("User not found");

    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    const isBookmarked = user.bookmarks.includes(internshipId);

    if (isBookmarked) {
        user.bookmarks = user.bookmarks.filter((id: any) => id.toString() !== internshipId);
    } else {
        user.bookmarks.push(internshipId);
    }

    await user.save();
    revalidatePath('/');
    revalidatePath('/saved');
    return isBookmarked ? 'removed' : 'added';
}

export async function getBookmarkedJobs() {
    await dbConnect();
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    if (!userId) return [];

    const user = await User.findById(userId).populate('bookmarks').lean();
    if (!user) return [];

    return JSON.parse(JSON.stringify(user.bookmarks || []));
}
