// const { request } = require("jsonwebtoken")
const jwt = require("jsonwebtoken")
const User = require("../models/user.models")
const { Router } = require("express")


// const jwt = request = require("jsonwebtoken")


const auth = async(req , res , next) =>{
    try {
        const authHeader = req.header("Authorization")
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).send({massage : "No Token Provided"})
        }

        const token = authHeader.replace("Bearer " , "")
        const decode = jwt.verify(token , process.env.SECRET_KEY)
        const user = await User.findOne({
            _id: decode._id,
            "tokens.token": token
        })
        if (!user) {
            return res.status(401).send({massage :"user is not found!.."})
        }

        req.user = user
        req.token = token
        next()

    } catch (error) {
        console.error('Error in auth middleware:', error);
        res.status(401).send({massage :"Unautherization!"})
    }
}



module.exports = auth