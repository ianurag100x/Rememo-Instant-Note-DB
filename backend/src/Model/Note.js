//Basic structure of a note

import mongoose, { mongo } from "mongoose";

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        }
    },
    {timestamps: true} // keep tracks of createdAt, updatedAt
);

const Note = mongoose.model("Note", noteSchema);

export default Note;