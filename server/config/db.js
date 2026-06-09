import mongoose from "mongoose";

const dbString = process.env.DATABASE_URI;

if(!dbString){
    throw new Error("Database String is not provided in .env file.");
}

const connectDB = async () => {
    mongoose.connection.on('connected', () => {
        console.log('Database Connected Successfully');
    })
    try {
        await mongoose.connect(dbString);
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

export default connectDB;