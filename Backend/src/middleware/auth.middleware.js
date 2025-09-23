import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import blacklistTokenSchema from "../models/blacklistToken.model.js";

const authenticateToken = async (req, res, next) => {
    const token = req.cookies["token"] || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({ message: "unauthorized" });
    }
    const isBlackListed = await blacklistTokenSchema.findOne({ token: token });
    if (isBlackListed) {
        res.status(401).json({ message: "message " });
    }
    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        const user = await userModel.findById(decode._id);
        req.user = user;
        return next();
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
};

export { authenticateToken };
