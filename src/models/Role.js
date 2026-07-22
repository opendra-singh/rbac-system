import mongoose from "mongoose";
const Schema = mongoose.Schema;
const ObjectID = Schema.Types.ObjectId;

const RoleSchema = Schema({
    role: {type: String, enum:['admin', 'organizer', 'user'], default:'user'},
    permissionsId:[{type:ObjectID, ref:'Permission'}]
})

export const RoleModel = mongoose.model("Role", RoleSchema);