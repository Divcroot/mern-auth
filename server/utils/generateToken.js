import jwt from "jsonwebtoken"
import ErrorHandler from "./errorHandler.js";

const secretKey = process.env.JWT_SECRET;

if(!secretKey){
    throw new ErrorHandler("Jwt secret not provided in env file.", 500);
}

export const generateToken = (_id) => {
    return jwt.sign({id: _id},  secretKey, {expiresIn: '7d'});
}