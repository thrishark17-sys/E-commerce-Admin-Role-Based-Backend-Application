const Users = require("../model/UserModel");
const bcrypt=require('bcrypt')
//add user controller

const addUser = async (req, res) => {
  const { name, email, phone, gender, address, profilePic, password } =req.body;
  const encryptedPassword = await bcrypt.hash(password,10);

  await Users.insertOne({
    name: name,
    email: email,
    phone: phone,
    gender: gender,
    address: address,
    profilePic: profilePic,
    password: encryptedPassword,
  });
  res.status(200).json({ message: "Register Successfully" });

  res.status(500).json({ message: " failed to Register " });
};




//get all users controller
const getUsers = async (req, res) => {
  try {
    const allUSers = await Users.find();
    if (!allUsers) {
      res.status(404).json({ message: "Users not found" });
    }
  } catch (error) {
    res.status(500).json({ message: "server not found" });
  }
};




//login controller

const login=async (req,res) => {
    try {
        const {username,password} = req.body;
        const foundUser = await Users.findOne({email:username});
        if(!foundUser) {
            res.status(400).json({message:"Wrong password.."});
        }
        res.status(200).json({message:"Login Successful.."});
    } catch (error){
        res.status(500).json({message:"server not found"});
    }
};

module.exports = { addUser, getUsers ,login};
