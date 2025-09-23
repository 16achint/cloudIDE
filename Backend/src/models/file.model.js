import mongoose from "mongoose";
// file model to store files of a project
const fileSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        type: { type: String, required: true },
        content: { type: String, default: "" },
        project: { type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true }, // reference to the project
        path: { type: String, required: true },
        isOpen: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export default mongoose.model("File", fileSchema);
