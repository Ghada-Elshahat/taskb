require('dotenv').config();

// const mongoose = require('mongoose');
// mongoose.connect('mongodb://127.0.0.1:27017/test');

// const Cat = mongoose.model('Cat', { name: String });

// const kitty = new Cat({ name: 'Zildjian' });
// kitty.save().then(() => console.log('meow'));

// const bcryptjs = require('bcryptjs');


const express = require('express');
const { connectDB } = require('./db/mongoose');
const app = express();
const cors = require('cors');

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended : true}));

// app.use("/tasks", taskRouter);

const registerRouter = require('./routes/user.route');
const task = require('./routes/task.route');


app.use(registerRouter);
app.use(task);



// app.use(require('./routes/user.route'));

const PORT = process.env.PORT || process.env.SECOUND__PORT;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
});


