'use server';

import dbConnect from '@/lib/db';
import Internship from '@/models/Internship';
import { revalidatePath } from 'next/cache';

export async function seedDatabase() {
    await dbConnect();

    const count = await Internship.countDocuments();
    if (count > 0) {
        return { success: true, message: 'Database already has data.' };
    }

    const internships = [
        {
            title: 'Frontend Developer Intern',
            company: 'TechCorp',
            role: 'Frontend',
            skillsRequired: ['React', 'TypeScript', 'Tailwind', 'CSS'],
            location: 'Remote',
            type: 'Remote',
            description: 'Join our team to build modern web applications using React and Next.js. Great learning opportunity for students.',
        },
        {
            title: 'Backend Engineering Intern',
            company: 'DataSystems',
            role: 'Backend',
            skillsRequired: ['Node.js', 'Express', 'MongoDB', 'Python'],
            location: 'New York, NY',
            type: 'Hybrid',
            description: 'Work on high-scale APIs and database optimization. Experience with MongoDB is a plus.',
        },
        {
            title: 'Full Stack Web Developer',
            company: 'StartupX',
            role: 'Full-stack',
            skillsRequired: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
            location: 'San Francisco, CA',
            type: 'On-site',
            description: 'We are looking for a versatile developer who loves building products from scratch.',
        },
        {
            title: 'AI/ML Research Intern',
            company: 'FutureAI',
            role: 'AI',
            skillsRequired: ['Python', 'PyTorch', 'TensorFlow', 'Data Science'],
            location: 'Boston, MA',
            type: 'Remote',
            description: 'Research and implement state-of-the-art machine learning models.',
        },
        {
            title: 'UI/UX Design Intern',
            company: 'CreativeStudio',
            role: 'Design',
            skillsRequired: ['Figma', 'Adobe XD', 'Prototyping', 'CSS'],
            location: 'London, UK',
            type: 'Remote',
            description: 'Help us design beautiful and user-friendly interfaces for our clients.',
        },
        {
            title: 'Software Engineer Intern',
            company: 'BigTech',
            role: 'General SE',
            skillsRequired: ['Java', 'C++', 'Algorithms', 'Data Structures'],
            location: 'Seattle, WA',
            type: 'On-site',
            description: 'Solve complex problems and work on large-scale systems.',
        }
    ];

    await Internship.insertMany(internships);
    revalidatePath('/');
    return { success: true, message: 'Seeding successful!' };
}
