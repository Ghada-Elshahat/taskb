
const mongoose = require('mongoose');

var url = "mongodb://127.0.0.1:27017/test";

exports.connectDB = async () => {
    try {
        await mongoose.connect(url)
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB....', error);
        process.exit(1);
    }
}



