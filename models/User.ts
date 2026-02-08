import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IUser extends Document {
    email: string;
    name: string;
    image?: string;
    password?: string;
    role: 'student' | 'canteen' | 'admin';
    collegeId: Types.ObjectId | any; // Allow populated college
    phone?: string;
    allowContact: boolean;
    isApproved: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            validate: {
                validator: function (v: string) {
                    return /^[^\s@]+@[^\s@]+\.edu$/.test(v);
                },
                message: 'Email must be a valid .edu email address',
            },
        },
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
        },
        password: {
            type: String,
            required: false, // Optional because we might support OAuth later or handle it differently
            select: false,   // Don't return password by default
        },
        image: {
            type: String,
            default: null,
        },
        role: {
            type: String,
            enum: ['student', 'canteen', 'admin'],
            default: 'student',
        },
        collegeId: {
            type: Schema.Types.ObjectId,
            ref: 'College',
            required: [true, 'College ID is required'],
        },
        phone: {
            type: String,
            trim: true,
            validate: {
                validator: function (v: string) {
                    return !v || /^\+?[\d\s-()]+$/.test(v);
                },
                message: 'Invalid phone number format',
            },
        },
        allowContact: {
            type: Boolean,
            default: false,
        },
        isApproved: {
            type: Boolean,
            default: function (this: IUser) {
                // Auto-approve students and admins, require approval for canteens
                return this.role !== 'canteen';
            },
        },
    },
    {
        timestamps: true,
    }
);

// Indexes for efficient queries
UserSchema.index({ email: 1 });
UserSchema.index({ collegeId: 1 });
UserSchema.index({ role: 1 });
UserSchema.index({ collegeId: 1, role: 1 });
UserSchema.index({ isApproved: 1, role: 1 });

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
