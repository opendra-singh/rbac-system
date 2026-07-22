import validator from 'validator';
import { RoleModel } from "../models/Role.js";
import { UserModel } from "../models/User.js";
import jwt from 'jsonwebtoken';
import bcrypt from "bcrypt"

export const signUp = async (req, res) => {

  const username = req.body.username
  const password = req.body.password
  const email    = req.body.email
  const fname    = req.body.fname
  const lname    = req.body.lname

  const isEmail = validator.isEmail(email);
  if( ! isEmail ) {
    res.status(400).send("Email is invalid")
  }

  const isUsername = validator.isLength(username, {min: 3, max: undefined});

  if( !isUsername ) {
    res.status(400).send("Username should contain 3 letters")
  }

    const isPassword = validator.isLength(password, {min: 3, max: undefined});

  if( !isPassword ) {
    res.status(400).send("Password should contain 3 letters")
  }

  const salt = await bcrypt.genSalt(10);
  const hasedPass = await bcrypt.hash(password, salt);

  const user = await UserModel.create({
    username : username,
    password : hasedPass,
    email    : email,
    fname    : fname,
    lname    : lname
  })

  const role = await RoleModel.create({

    role: 'user',
    userId: user._id
  })

  res.status(200).send("SignUp done")

}

export const signIn = async (req, res) => {

  const {username, password} = req.body;

  const user = await UserModel.findOne({username});

  if(!user) {
    res.status(403).send('Invalid Credentials');
    return;
  }
  const checkMatch = await bcrypt.compare( password, user.password )
  if( !checkMatch ) {
    res.status(403).send('Invalid Credentials');
    return;
  }

  const token = jwt.sign({
    id:user._id
  }, process.env.JWT_SECRET)

  res.status(200).json({token});
}