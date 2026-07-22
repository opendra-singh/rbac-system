import { UserModel } from "../models/User.js";
import bcrypt from 'bcrypt';
import { RoleModel } from "../models/Role.js";

export const logingIn =  async (req, res) => {

  const {username, password} = req.body;
  const user = await UserModel.findOne({username});

  if(!user){
    res.status(403).json({message:"Invalid details"})
    return;
  }

  const checkMatch = await bcrypt.compare(password, user.password)
  if(!checkMatch){
    res.status(403).json({message:"Invalid details"})
    return;
  }

  const role = await RoleModel.findOne({userId:user._id})

  if( role.role != 'admin' ) {
    res.status(403).json({message:"User is not allowed to access Admin Account"})
  }

  res.status(200).json({message:"Logged in"})

}

export const fetch = async (req, res) => {

  const allAdmin = await UserModel.aggregate([
  {
    $lookup: {
      from: "roles",
      localField: "_id",
      foreignField: "userId",
      as: "result"
    }
	},
  {
    $unwind: "$result"
  },
  {
    $match: {
      "result.role":"admin"
    }
  },
  {
    $project: {
      _id:{$toString:"$_id"},
      fullname:{
        $concat : ["$fname", " ", "$lname"]
      }
    }
  }
])

res.status(200).json({
    data:allAdmin
  })
}