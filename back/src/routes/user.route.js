const express = require('express');
const User = require('../models/user.models');
const { default: mongoose } = require('mongoose');
const router = express.Router();
const multer = require('multer');
const jwt = require("jsonwebtoken")
const bcryptjs = require("bcryptjs")
const auth = require('../middleware/auth.middleware')
const { adminRole } = require('../middleware/admin.middleware')


// const http = require('http');
// console.log(http)

// router.post("/register", async(req, res) => {
//     try {
//         const {name , password , email} = req.body
//         const user = new User({
//             name,email,password
//         });
//         const token =await jwt.sign({id : user._id},"ghada" ,{expiresIn : "1h"})
//         user.token =token 
//         await user.save();
//         res.status(201).send({ message: "User registered successfully" , user , token } );
//     } catch (error) {
//         console.error('Error registering user:', error);
//         res.status(500).send({ message: "Error registering user" });
//     }
// })


router.post("/register", async(req, res) => {
    try {
        const {name , email , password} = req.body
        const user = new User({
            name,email,password
        });
        await user.genratedToken()
        // await user.save();
        res.status(201).send({ message: "User registered successfully"} );

    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).send({ message : "Error registering user" });
    }
})

 
router.get("/getUser", async(req, res) => {
    try {
        const user = await User.find({});
        res.status(200).send(user);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).send({ massage : "Error fetching users" });
    }
});


router.get("/getOne/:id",auth,adminRole("admin", "editor"), async(req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).send({ message: "Invalid user ID" });
        }
        const getOne = await User.findById(id);
        if (!getOne) return res.status(404).send({ message: "User not found" });
        res.status(200).send(getOne);
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).send({ massage : "Error fetching user" });
    }
});


router.patch("/update/:id", auth , async(req, res) => {
    try {
        const id = req.params.id;
        const update = await User.findById(id);
        const user = Object.keys(req.body);
        // const updatedUser = await User.findByIdAndUpdate(id, req.body, { 
        //     returnDocument: "after",
        //     runValidators: true
        //  });
        user.forEach(ele => update[ele] = req.body[ele]);
        await update.save();
        if (!updatedUser) return res.status(404).send({ message: "User not found" });
        res.status(200).send(updatedUser);
    } catch (error) {
        res.status(500).send({ massage : "Error updating user" });
    }
});


router.delete("/delete/:id", async(req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).send({ message: "Invalid user ID" });
        }
        const deletedUser = await User.findByIdAndDelete(id);
        if (!deletedUser) {
            return res.status(404).send({ message: "User not found" });
        }
        res.status(200).send({ message: "User deleted successfully" });
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).send({ massage : "Error deleting user" });
    }
});


const config = multer({
    limits: {
        fileSize: 1024 * 1024, 
        files: 1
    },
})


router.post("/avatar/:id",auth,adminRole("admin", "editor"), config.single("avatar"), async(req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).send({ message: "Invalid avatar ID" });
        }
        const user = await User.findById(id);
        user.avatar = req.file.buffer
        user.avatarType = req.file.mimetype
        await user.save()
        res.status(200).send({ message: "Avatar uploaded successfully" })
    } catch (error) {
        res.status(500).send({ message: "Error uploading avatar" });
    }
});


router.get("/avatar/:id",auth,adminRole("admin", "editor"), async(req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).send({ message: "Invalid avatar ID" });
        }
        const user = await User.findById(id);
        if (!user || !user.avatar) {
            return res.status(404).send({ message: "Avatar not found" });
        }
        res.set('Content-Type', user.avatarType);
        res.send(user.avatar);
    } catch (error) {
        res.status(500).send({ message: "Error fetching avatar" });
    }
});


router.post("/login",auth, async(req, res) => {
    try {
        const user = await User.findByCredentials( req.body.email, req.body.password );
        if (!user) return res.status(401).send({ message: "Invalid credentials" });
        await user.genratedToken()
        res.status(200).send({ message: "Login successful", user });
    } catch (error) {
        res.status(401).send( error.message );
    }
})


router.get("/profile" , auth ,adminRole("admin", "editor"), async(req , res) =>{
    try {
        res.send(req.user)
    } catch (error) {
        res.status(500).send({ message : "Error fetching profile" });
    }
})


router.delete("/logout", auth,adminRole("admin", "editor"), async(req, res) => {
    try {
        req.user.tokens = req.user.tokens.filter( f => f.token !== req.token);
        await req.user.save();
        res.status(200).send({ message: "Logout successful" });
    } catch (error) {
        res.status(500).send({ message: "Error logging out" });
    }
})


router.delete("/logoutAll", auth,adminRole("admin", "editor"), async(req, res) => {
    try {
        req.user.tokens = [];
        await req.user.save();
        res.status(200).send({ message: "Logged out from all sessions" });
    } catch (error) {   
        res.status(500).send({ message: "Error logging out from all sessions" });
    }
})


module.exports = router