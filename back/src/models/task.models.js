
const mongoose = require("mongoose")

const task = new mongoose.Schema({

    title : {
        type :String,
        required : true
    },
    desc : {
        type :String,
        required : true
    },
    complated : {
        type :Boolean,
        default : false
    },

    ownar : {
        ownar : mongoose.Schema.Types.ObjectId,
        required : true,
        ref : "User"
    }

} , {timestamps : true});






const Task = mongoose.model("Task", task);
module.exports = Task; 