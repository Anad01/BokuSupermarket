const mongoose = require("mongoose");
const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    color: {
        type: String,
        //required: true
    }    
}, {
    timestamps: true
});
//create model from schema
const Product = mongoose.model("Product", ProductSchema);
module.exports = Product;