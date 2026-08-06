const mongose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        const uri = process.env.Mongo_URI || "mongodb://localhost:27017/Bokusupermarket";
        const conn = await mongose.connect(process.env.Mongo_URI );
        console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;