import mongoose, { Document, Schema } from 'mongoose';

export interface IWeatherCache extends Document {
    key: string;
    data: any;
    createdAt: Date;
}

const WeatherCacheSchema: Schema = new Schema({
    key: {
        type: String,
        required: true,
        unique: true
    },
    data: {
        type: Object,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        index: { expires: 900 } // 15 minutes (900 seconds)
    }
});

export default mongoose.model<IWeatherCache>('WeatherCache', WeatherCacheSchema);
