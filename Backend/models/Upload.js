
import mongoose from "mongoose";

const uploadSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            // unique: true //this will ensure that each user can only have one profile image
        },

        originalName: {
            type: String,
            required: true
        },

        filename: {
            type: String,
            required: true
        },

        path: {
            type: String,
            required: true
        },

        mimetype: {
            type: String,
            required: true
        },

        size: {
            type: Number,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const Upload = mongoose.model("Upload", uploadSchema);

export default Upload;
