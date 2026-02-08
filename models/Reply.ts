import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IReply extends Document {
    reviewId: Types.ObjectId;
    canteenId: Types.ObjectId;
    text: string;
    createdAt: Date;
    updatedAt: Date;
}

const ReplySchema = new Schema<IReply>(
    {
        reviewId: {
            type: Schema.Types.ObjectId,
            ref: 'Review',
            required: [true, 'Review ID is required'],
        },
        canteenId: {
            type: Schema.Types.ObjectId,
            ref: 'CanteenProfile',
            required: [true, 'Canteen ID is required'],
        },
        text: {
            type: String,
            required: [true, 'Reply text is required'],
            trim: true,
            minlength: [5, 'Reply must be at least 5 characters'],
            maxlength: [500, 'Reply cannot exceed 500 characters'],
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
ReplySchema.index({ reviewId: 1 });
ReplySchema.index({ canteenId: 1, createdAt: -1 });
ReplySchema.index({ reviewId: 1, canteenId: 1 }, { unique: true }); // One reply per canteen per review

export default mongoose.models.Reply || mongoose.model<IReply>('Reply', ReplySchema);
