import { registerSchema } from "../config/zod.js"
import User from "../models/User.js";
import ErrorHandler from "../utils/errorHandler.js";
import sanitize from 'mongo-sanitize'
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { generateToken } from "../utils/generateToken.js";


export const registerUser = async (req, res) => {
    const validation = registerSchema.safeParse(sanitize(req.body));

    if(!validation.success){
        const zodError = validation.error;

        let firstErrorMessage = "Validation Error";
        let allErrors = [];

        if(zodError?.issues && Array.isArray(zodError.issues)){
            allErrors = zodError.issues.map((issue) => ({
                field: issue.path? issue.path.join('.') : 'Unknown Error',
                code: issue.code,
                message: issue.message || "Validation Error"
            }));
            
            firstErrorMessage = allErrors[0]?.message || "Validation Error"
        }

        throw new ErrorHandler(firstErrorMessage, 400);
    }

    const {name, email, password} = validation.data;

    const existingUser = await User.findOne({email});

    if(existingUser){
        throw new ErrorHandler("User already exists", 400);
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = await User.create({
        name,
        email,
        password: hashedPassword
    });
    await newUser.save();

    const userObj = newUser.toObject();
    delete userObj.password;

    const token = generateToken(newUser._id);

    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'development' ? 'strict' : 'none',
        maxAge: 7 * 24 * 60 * 60 * 1000

    })

    res.status(201).json({success: true, message: "Account created successfully", data: userObj, token});
}

export const loginUser = async (req, res) => {

}