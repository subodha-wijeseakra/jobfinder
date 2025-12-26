import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IInternship extends Document {
    title: string;
    company: string;
    role: string;
    skillsRequired: string[];
    location: string;
    type: 'Remote' | 'On-site' | 'Hybrid';
    description: string;
    createdAt: Date;
}

const InternshipSchema: Schema = new Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    skillsRequired: { type: [String], required: true },
    location: { type: String, required: true },
    type: { type: String, enum: ['Remote', 'On-site', 'Hybrid'], required: true },
    description: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

// Check if model exists to prevent overwrite in hot reload
const Internship: Model<IInternship> = mongoose.models.Internship || mongoose.model<IInternship>('Internship', InternshipSchema);

export default Internship;
