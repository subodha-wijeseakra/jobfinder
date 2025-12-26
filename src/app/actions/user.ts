'use server';

import dbConnect from '@/lib/db';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { z } from 'zod';

// Zod Schema for validation
const UserPreferencesSchema = z.object({
    skills: z.array(z.string()).min(1, "At least one skill is required"),
    preferredRole: z.string().min(1, "Preferred role is required"),
    experienceLevel: z.enum(['Beginner', 'Intermediate', 'Expert'])
});

export async function getUser() {
    await dbConnect();
    const cookieStore = await cookies();
    const userId = cookieStore.get('userId')?.value;

    if (!userId) return null;

    try {
        const user = await User.findById(userId);
        return user ? JSON.parse(JSON.stringify(user)) : null;
    } catch (error) {
        return null;
    }
}

export async function updateUserPreferences(formData: {
    skills: string[];
    preferredRole: string;
    experienceLevel: string;
}) {
    await dbConnect();
    const cookieStore = await cookies();
    let userId = cookieStore.get('userId')?.value;

    // Validate input with Zod
    const result = UserPreferencesSchema.safeParse(formData);

    if (!result.success) {
        throw new Error(result.error.errors[0].message);
    }

    const validatedData = result.data;

    try {
        let user;
        if (userId) {
            user = await User.findById(userId);
        }

        if (!user) {
            // Create new user
            user = await User.create({
                skills: validatedData.skills,
                preferredRole: validatedData.preferredRole,
                experienceLevel: validatedData.experienceLevel,
            });
            // Set cookie
            cookieStore.set('userId', user._id.toString());
        } else {
            // Update existing
            user.skills = validatedData.skills;
            user.preferredRole = validatedData.preferredRole;
            user.experienceLevel = validatedData.experienceLevel;
            await user.save();
        }

        revalidatePath('/');
        return JSON.parse(JSON.stringify(user));
    } catch (error) {
        console.error('Error updating preferences:', error);
        throw new Error('Failed to update preferences');
    }
}
