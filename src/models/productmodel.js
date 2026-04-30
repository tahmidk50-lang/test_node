import mongoose from "mongoose";

const producSchema=new mongoose.Schema({
name : String,
price: Number,
discountPrice:Number,
description:String,
stock:Number,
Image:String,

})

const Product = mongoose.model("product",producSchema)

export default Product