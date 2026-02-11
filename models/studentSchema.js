const mongoose=require('mongoose');

const studentModel = new mongoose.Schema({
    name:{
        type:String,
        required:[true,"name Field cannot be empty"]
    },
    rollno:{
        type:Number,
        required:[true,"rollno. Field cannot be empty"],
        unique:true,
    },
})

module.exports = mongoose.model("Student", studentModel);