import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
    {
        owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
        replId: { type: String, required: true, unique: true },
        language: { type: String, required: true },
        // isPublic: { type: Boolean, default: false },
    },
    { timestamps: true }
);

const projectModel = mongoose.model("Project", projectSchema);
export default projectModel;
