import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IReview extends Document {
    itemId: Types.ObjectId;
    studentId: Types.ObjectId;
    rating: number;
    text: string;
    images: string[];
    collegeId: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
    {
        itemId: {
            type: Schema.Types.ObjectId,
            ref: 'Item',
            required: [true, 'Item ID is required'],
        },
        studentId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'Student ID is required'],
        },
        rating: {
            type: Number,
            required: [true, 'Rating is required'],
            min: [1, 'Rating must be at least 1'],
            max: [5, 'Rating cannot exceed 5'],
        },
        text: {
            type: String,
            required: [true, 'Review text is required'],
            trim: true,
            minlength: [10, 'Review must be at least 10 characters'],
            maxlength: [1000, 'Review cannot exceed 1000 characters'],
        },
        images: {
            type: [String],
            required: true,
            validate: {
                validator: function (v: string[]) {
                    return v.length > 0;
                },
                message: 'At least one image is required for the review',
            },
        },
        collegeId: {
            type: Schema.Types.ObjectId,
            ref: 'College',
            required: [true, 'College ID is required'],
        },
    },
    {
        timestamps: true,
    }
);

// Indexes
ReviewSchema.index({ itemId: 1, createdAt: -1 });
ReviewSchema.index({ studentId: 1, createdAt: -1 });
ReviewSchema.index({ collegeId: 1 });
ReviewSchema.index({ itemId: 1, studentId: 1 }, { unique: true }); // One review per student per item

export default mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);
