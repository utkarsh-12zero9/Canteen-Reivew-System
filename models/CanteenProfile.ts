import mongoose, { Schema, Document, Types } from 'mongoose';

export interface ICanteenProfile extends Document {
    userId: Types.ObjectId;
    name: string;
    phone: string;
    openTimings: string;
    collegeId: Types.ObjectId;
    description?: string;
    createdAt: Date;
    updatedAt: Date;
}

const CanteenProfileSchema = new Schema<ICanteenProfile>(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User ID is required'],
            unique: true,
        },
        name: {
            type: String,
            required: [true, 'Canteen name is required'],
            trim: true,
        },
        phone: {
            type: String,
            required: [true, 'Phone number is required'],
            trim: true,
        },
        openTimings: {
            type: String,
            required: [true, 'Open timings are required'],
            trim: true,
            default: '8:00 AM - 8:00 PM',
        },
        collegeId: {
            type: Schema.Types.ObjectId,
            ref: 'College',
            required: [true, 'College ID is required'],
        },
        description: {
            type: String,
            trim: true,
            maxlength: 500,
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
CanteenProfileSchema.index({ userId: 1 });
CanteenProfileSchema.index({ collegeId: 1 });
CanteenProfileSchema.index({ collegeId: 1, name: 1 });

export default mongoose.models.CanteenProfile ||
    mongoose.model<ICanteenProfile>('CanteenProfile', CanteenProfileSchema);
