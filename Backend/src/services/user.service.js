import userModel from "../models/user.model.js";

const createUser = async ({ username, email, hashpassword }) => {
    const user = new userModel({
        username,
        email,
        password: hashpassword,
    });

    await user.save();

    return user;
};

export { createUser };
