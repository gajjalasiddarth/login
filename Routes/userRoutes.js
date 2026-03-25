const express =require("express");
const router = express.Router();
const User =require("../model/User");
router.post("/register", async (req,res)=> {
    const user =new User(req.body);
    await user.save();
    res.send(user);

});
router.post("/login",async(req,res)=>{
    const user =await User.findOne({
        username:req.body.username,
        password:req.body.password
    });
    if(user){
        res.send("login success");
    }else{
        res.send("invalid credentials");
    }
});

module.exports = router;