import mongoose, { Schema, Document, Types } from 'mongoose';

export interface IItem extends Document {
    canteenId: Types.ObjectId;
    name: string;
    description?: string;
    price: number;
    images: string[];
    isAvailable: boolean;
    category?: string;
    collegeId: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const ItemSchema = new Schema<IItem>(
    {
        canteenId: {
            type: Schema.Types.ObjectId,
            ref: 'CanteenProfile',
            required: [true, 'Canteen ID is required'],
        },
        name: {
            type: String,
            required: [true, 'Item name is required'],
            trim: true,
        },
        description: {
            type: String,
            trim: true,
            maxlength: 500,
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative'],
        },
        images: {
            type: [String],
            default: [],
            validate: {
                validator: function (v: string[]) {
                    return v.length > 0;
                },
                message: 'At least one image is required',
            },
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
        category: {
            type: String,
            trim: true,
            enum: ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Beverages', 'Desserts', 'Other'],
            default: 'Other',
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

// Indexes for efficient querying
ItemSchema.index({ canteenId: 1 });
ItemSchema.index({ collegeId: 1 });
ItemSchema.index({ canteenId: 1, isAvailable: 1 });
ItemSchema.index({ collegeId: 1, category: 1 });
ItemSchema.index({ collegeId: 1, isAvailable: 1 });

export default mongoose.models.Item || mongoose.model<IItem>('Item', ItemSchema);
