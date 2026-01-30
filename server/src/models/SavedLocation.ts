import mongoose, { Document, Schema } from 'mongoose';

export interface ISavedLocation extends Document {
    userId: mongoose.Types.ObjectId;
    name: string;
    country?: string;
    lat: number;
    lon: number;
    isFavorite: boolean;
}

const SavedLocationSchema: Schema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    name: {
        type: String,
        required: [true, 'City name is required']
    },
    country: {
        type: String
    },
    lat: {
        type: Number,
        required: true
    },
    lon: {
        type: Number,
        required: true
    },
    isFavorite: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Compound index to prevent duplicate cities for the same user
SavedLocationSchema.index({ userId: 1, lat: 1, lon: 1 }, { unique: true });

export default mongoose.model<ISavedLocation>('Location', SavedLocationSchema);
