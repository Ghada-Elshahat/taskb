const express = require('express');
const router = express.Router();
const jwt = require("jsonwebtoken")
const auth = require('../middleware/auth.middleware')
const Task = require('../models/task.models');



router.post("/addTask",auth, async(req, res) => {
    try {
        const { title, desc } = req.body;
        const task = new Task({
            owner : req.user._id,
            title,
            desc,
        });
        await task.save();
        res.status(201).send({ message: "Task added successfully", task })
    } catch (error) {
        console.error('Error adding task:', error);
        res.status(500).send({ message: "Error adding task" });
    }
})

router.get("/getTask", auth, async(req, res) => {
    try {
        const getTask = await Task.find({ ownar: req.user._id }).populate('ownar')
        res.status(200).send({  data: getTask });
    } catch (error) {
        res.status(500).send({ message: "Error retrieving tasks" });
    }
});


router.get("/taskMe/:id", auth, async(req, res) => {
    try {
        const _id = req.params.id;
        const getTask = await Task.findOne({ _id: _id, ownar: req.user._id }).populate('ownar')
        if (!getTask) {
            return res.status(404).send({ message: "Task not found" });
        }
        res.status(200).send({ data: getTask });
    } catch (error) {
        res.status(500).send({ message: "Error retrieving task" });
    }
});


router.patch("/updateTask/:id", auth, async(req, res) => {
    try {
        const _id = req.params.id;
        const updates = req.body;
        const task = await Task.findOneAndUpdate({ _id: _id, ownar: req.user._id }, req.body, { returnDocument: "after" }).populate('ownar');
        res.status(200).send({ message: "Task updated successfully", data: task });
    } catch (error) {
        res.status(500).send({ message: "Error updating task" });   
        }
    });


router.delete("/deleteTask/:id", auth, async(req, res) => {
    try {
        const _id = req.params._id;
        const task = await Task.findOneAndDelete({ _id: _id, ownar: req.user._id });    
        if (!task) {
            return res.status(404).send({ message: "Task not found" });
        }
        res.status(200).send({ message: "Task deleted successfully" });
    } catch (error) {
        res.status(500).send({ message: "Error deleting task" });
    }   
})



module.exports = router