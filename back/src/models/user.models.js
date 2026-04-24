
const mongoose = require('mongoose');
const validator = require('validator');
// require("dotenv").config();
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken")


const userData = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        toLowerCase: true,
        unique: true,
        trim : true,
        validate(value) {
            if (!validator.isEmail(value)) {
                throw new Error("Invalid email address");
            }
        }
    },
    age: {
        type: Number,
        default: 18,
        validate(value) {
            if (value <= 0) {
                throw new Error("Age must be a positive number");
            }
        }
    },

    tokens : [
        {
            token: {
                type : String,
                required : true
            }
        }
    ],

    password: { 
        type: String,
        required: true,
        trim : true,
        validate(value) {
            var strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{6,}$");
            if(!strongRegex.test(value)) {
                throw new Error("Password must be at least 6 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character");
            }
        }
    },

    // isAdmin: {
    //     type: Boolean,
    //     default: false
    // },


    role: {
        type: String,
        enum: ["user", "admin" , "editor" , "student"],
        default: "student"
    },

    avatar: Buffer,
    avatarType: String

    
}, { timestamps: true });

userData.virtual("tasks", {
    ref : "Task",
    localField : "_id",
    foreignField : "ownar"
})


userData.pre("save", async function() {
    const user = this
    if (user.isModified("password"))
    user.password = await bcryptjs.hash(user.password, 10);
});

userData.statics.findByCredentials = async function({ email, password }){
    const user = await this.findOne({ email : email });
    if (!user) {
        throw new Error("Invalid email or password");
    }
    const isMatched = await bcryptjs.compare(password, user.password);
    if (!isMatched) {
        throw new Error("Invalid email or password");
    }
    return user;
};


userData.methods.genratedToken = async function (){
    const user = this
    const token = jwt.sign({_id : user._id.toString() }, process.env.SECRET_KEY ,{expiresIn:"5h"})
    user.tokens = user.tokens.concat({token})
    await user.save()
    return token
}


userData.methods.toJSON = function(){
    const user = this 

    const newUser = user.toObject()
    
    delete newUser.password
    delete newUser.tokens

    return newUser

}


const User = mongoose.model('User', userData)
module.exports = User


