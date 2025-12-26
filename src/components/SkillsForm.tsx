'use client';

import { useState } from 'react';
import { updateUserPreferences } from '@/app/actions/user';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { X, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SkillsForm() {
    const [skillInput, setSkillInput] = useState('');
    const [skills, setSkills] = useState<string[]>([]);
    const [preferredRole, setPreferredRole] = useState('');
    const [experienceLevel, setExperienceLevel] = useState('Beginner');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleAddSkill = () => {
        if (skillInput.trim() && !skills.includes(skillInput.trim())) {
            setSkills([...skills, skillInput.trim()]);
            setSkillInput('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddSkill();
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setSkills(skills.filter(s => s !== skillToRemove));
    };

    const handleSubmit = async () => {
        if (skills.length === 0 || !preferredRole) return;

        setIsLoading(true);
        try {
            await updateUserPreferences({
                skills,
                preferredRole,
                experienceLevel
            });
            // Refresh handled by server action revalidate, but we might want to ensure UI updates
            router.refresh();
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[80vh] p-4">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle>Welcome! Let's get to know you.</CardTitle>
                    <CardDescription>Tell us about your skills to get personalized internship recommendations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Add Core Skills</label>
                        <div className="flex gap-2">
                            <Input
                                placeholder="e.g. React, Node.js, Python"
                                value={skillInput}
                                onChange={(e) => setSkillInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                            />
                            <Button onClick={handleAddSkill} variant="secondary">Add</Button>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-2">
                            {skills.map(skill => (
                                <Badge key={skill} variant="secondary" className="px-3 py-1 text-sm flex items-center gap-1">
                                    {skill}
                                    <X className="w-3 h-3 cursor-pointer" onClick={() => removeSkill(skill)} />
                                </Badge>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Preferred Role</label>
                        <Input
                            placeholder="e.g. Frontend Developer, Data Scientist"
                            value={preferredRole}
                            onChange={(e) => setPreferredRole(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Experience Level</label>
                        <div className="flex gap-4">
                            {['Beginner', 'Intermediate', 'Expert'].map((level) => (
                                <div key={level} className="flex items-center space-x-2">
                                    <input
                                        type="radio"
                                        id={level}
                                        name="experience"
                                        value={level}
                                        checked={experienceLevel === level}
                                        onChange={(e) => setExperienceLevel(e.target.value)}
                                        className="accent-primary h-4 w-4"
                                    />
                                    <label htmlFor={level}>{level}</label>
                                </div>
                            ))}
                        </div>
                    </div>

                </CardContent>
                <CardFooter>
                    <Button
                        className="w-full"
                        onClick={handleSubmit}
                        disabled={isLoading || skills.length === 0 || !preferredRole}
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        Find Internships
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
}
