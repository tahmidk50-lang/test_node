import mongoose from "mongoose"

const connectdatabase = () =>{

    mongoose.connect("mongodb://localhost:27017")
    console.log("connected")

}

export default connectdatabase