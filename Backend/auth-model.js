import mongoose from "mongoose";
import { Schema } from "mongoose";

const authSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        // required: true,
    }
}, { timestamps: true })

// authSchema.index({})

export const User = mongoose.model("User", authSchema)