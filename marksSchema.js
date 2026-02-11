const mongoose=require('mongoose');

const marksModel = new mongoose.Schema({
    subjectName:{
        type:String,
        required:[true]
    },
    subjectID:{
        type:Number,
        required:[true]
    },
    marks:{
        type:Number,
        required:[true]
    },
    studentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Student",
        required:true,
    }
})


module.exports = mongoose.model("Mark", marksModel);

