import { validationResult } from "express-validator";
import userModel from "../models/user.model.js";
import { createUser } from "../services/user.service.js";
import blacklistTokenModel from "../models/blacklistToken.model.js";

const registerUser = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array() });
    }

    const { username, email, password } = req.body;
    const isUserExist = await userModel.findOne({ email });
    if (isUserExist) {
        return res.status(400).json({ message: "user already exist" });
    }

    const hashpassword = await userModel.hashPassword(password);
    const user = await createUser({
        username,
        email,
        hashpassword,
    });
    const token = user.generateAuthToken();
    res.status(200).json({ user, token });

    res.status(201).json({ message: "User registered successfully" });
};

const loginUser = async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({ error: error.array() });
    }
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
        return res.status(401).json({ message: "Invalid password" });
    }
    const token = user.generateAuthToken();
    res.cookie("token", token);
    res.status(200).json({ user, token });
};

const logoutUser = async (req, res) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    await blacklistTokenModel.create({ token: token });
    res.clearCookie("token");
    res.status(200).json({ message: "Logged out successfully" });
};

const userProfile = async (req, res) => {
    const userId = req.user.id;
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ user });
};

export { registerUser, loginUser, logoutUser, userProfile };
