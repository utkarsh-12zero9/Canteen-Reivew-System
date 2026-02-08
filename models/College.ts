import mongoose, { Schema, Document } from 'mongoose';

export interface ICollege extends Document {
    name: string;
    domain: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const CollegeSchema = new Schema<ICollege>(
    {
        name: {
            type: String,
            required: [true, 'College name is required'],
            trim: true,
            unique: true,
        },
        domain: {
            type: String,
            required: [true, 'College domain is required'],
            trim: true,
            lowercase: true,
            unique: true,
            validate: {
                validator: function (v: string) {
                    return /^[a-z0-9.-]+\.edu$/.test(v);
                },
                message: 'Domain must be a valid .edu domain',
            },
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
CollegeSchema.index({ domain: 1 });
CollegeSchema.index({ isActive: 1 });

export default mongoose.models.College || mongoose.model<ICollege>('College', CollegeSchema);
