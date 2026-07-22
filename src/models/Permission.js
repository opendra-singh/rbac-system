import mongoose from "mongoose";
const Schema = mongoose.Schema;
const ObjectID = Schema.Types.ObjectId;

const PermissionSchema = Schema({
    permission:{type:String, required:true, unique:true}
})

export const PermissionModel = mongoose.model("Permission", PermissionSchema);