import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
    email?: string; // Optional for this simple app
    skills: string[];
    preferredRole: string;
    experienceLevel: 'Beginner' | 'Intermediate' | 'Expert';
    bookmarks: mongoose.Types.ObjectId[];
    createdAt: Date;
}

const UserSchema: Schema = new Schema({
    email: { type: String },
    skills: { type: [String], default: [] },
    preferredRole: { type: String, default: '' },
    experienceLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Expert'], default: 'Beginner' },
    bookmarks: [{ type: Schema.Types.ObjectId, ref: 'Internship' }],
    createdAt: { type: Date, default: Date.now },
});

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
