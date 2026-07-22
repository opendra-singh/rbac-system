import mongoose from "mongoose";

export default async function connectDB() {
    try{
        const connectDB = await mongoose.connect("mongodb+srv://oprack:opendra@cluster0.et7byr8.mongodb.net/rbac_system")
        console.log('DB connected')
    } catch(err) {
        console.log(err)
    }
}
