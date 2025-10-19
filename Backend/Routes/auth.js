const express = require("express");
const User = require("../Models/User");
const router = express.Router();
const bcrypt = require("bcryptjs");
const {body, validationResult} = require("express-validator");
const jwt = require("jsonwebtoken");
const userData = require("../Middleware/userDate");
const jwt_secret  = "secret$code";

//creating a new user
router.post("/createUser",  [
    body("name", "enter a valid name").isLength({min:3}),
    body("email" ,"enter a valid email").isEmail(),
    body("password","password should be at least 5 chars" ).isLength({min:5})
] ,async(req, res) =>{

    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({errors:errors.array()});
    }
    try{
        let user = await User.findOne({email:req.body.email});
        if(user){return res.status(400).json({error:"sorry user with the same email already exists"})
    }
const salt = await bcrypt.genSalt(10);
const secPass = await bcrypt.hash(req.body.password, salt);

user = await User.create({
    name:req.body.name,
    email:req.body.email,
    password:secPass,
});
const data = {
    user:{
        id: user.id
    }
}
const auth_token = jwt.sign(data, jwt_secret)
res.json({success: true, auth_token:auth_token});

}catch(error){
    console.error(error.message);
    res.status(500).send("some error occurred");
}
})

//login
router.post("/login", [
    body('email', 'enter a valid email').isEmail(),
    body('password', 'password cannot be blank').exists(),
  ],  async(req, res) =>{
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors:errors.array()});
    }
    const {email, password} = req.body;
    try{
        let user = await User.findOne({email:email});
        if(!user){
            return res.status(400).json({errors:"try to login with correct credentials"});
        }
        const passwordCompare = await bcrypt.compare(password, user.password);
        if(!passwordCompare){
            return res.status(400).json({errors:"the credentials are not correct"});
        }
        const data = {
            user:{
                id:user.id,
            }
        }
        const auth_token = await jwt.sign(data, jwt_secret)
        res.json({success:true, auth_token:auth_token});

    }catch(error){
        res.status(500).send("internal server error");
    }
});

//logging in using the details
router.post("/getUser", userData, async(req, res) => {
    try{
        // eslint-disable-next-line no-undef
        userID = req.user.id;
        // eslint-disable-next-line no-undef
        const user = await User.findById(userID).select(-password);
        res.send(user);
    }catch(error){
        console.error(error.message);
        res.status(500).send("some server error");
    }
})