import mongoose from "mongoose";
// import { DB_NAME } from "../constants.js";
import dotenv from 'dotenv';
dotenv.config();
console.log(process.env.MONGO_URI);
// console.log(DB_NAME);
const connectDB = async () =>{
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGO_URI}`)
console.log(`Database connected !! DB host ${connectionInstance.connection.host}`);
        // console.log(connectionInstance);
    } catch(error){
    console.error(" MongoDB connection error:", error.message);
    process.exit(1);
}
}
export default connectDB;