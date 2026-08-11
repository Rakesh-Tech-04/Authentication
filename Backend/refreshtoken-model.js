import mongoose from "mongoose";
import { Schema } from "mongoose";

const refreshSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    refreshtokenHash: {
        type: String,
        required: true,
        index: true
    },
    isValid: {
        type: Boolean,
        default: true
    }
}, { timestamps: true })

export const Refreshtoken = mongoose.model("Refreshtoken", refreshSchema)