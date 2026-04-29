import mongoose from "mongoose";

const producSchema=new mongoose.Schema({
name : String,
price: Number,
discountPrice:Number,
description:String,
stock:Number,
Image:String,

})
const CourseModel = new mongoose.Schema({
    name : String,
    description:String,
price: Number,
})
const userModel= new mongoose.Schema({
Username:String,
email:Number
})

const Course = mongoose.model("courser",CourseModel)
const User = mongoose.model("user",userModel)
const Product = mongoose.model("product",producSchema)

export default Course
export default User
export default Product