import mongoose from "mongoose";
const Schema = mongoose.Schema;
const ObjectID = Schema.Types.ObjectId

const UserSchema = Schema({
    username: {type: String, unique: true, required: true, minlength:3},
    password: {type: String, required: true, minlength:3},
    email: {type: String, unique: true, required: true, minlength:3},
    fname: {type: String, required: true},
    lname: {type: String, required: true},
    roleId:{type:ObjectID, ref:'Role', required:true}
})

export const UserModel = mongoose.model("User", UserSchema);