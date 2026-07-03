const mongoose = require("mongoose")


async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('DataBase Connected Successfully !');
    } catch (error) {
        console.log(`Something went wrong while connecting database ${error}`);

    }
}

module.exports = connectDB;