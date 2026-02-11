const Student = require('../models/studentSchema');

const newstud=async(req,res)=>{
    try {
        const name= req.body.name;
        const rollno= req.body.rollno;

        if(!name || !rollno){
            return res.status(400).json({
                message:"name and rollno reqd"
            })
        }

        const student = await Student.create({
            name,
            rollno
        });

        res.status(201).json({
            message:"New Student added",
            data: student
        })

    } catch (error) {
        res.status(500).json({error});
    }
}

const readstud = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;

        const skip = (page - 1) * limit;

        const students = await Student.find()
            .skip(skip)
            .limit(limit);

        const total = await Student.countDocuments();

        res.status(200).json({
            page,
            limit,
            totalStudents: total,
            totalPages: Math.ceil(total / limit),
            data: students
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// const readstud = async(req,res)=>{
//     try {
//         const students = await Student.find();

//         res.status(200).json({
//             count: students.length,
//             data: students
//         })
//     } catch (error) {
//         res.status(500).json({error});
//     }
// }
const readbyid = async(req,res)=>{
    try {
        const id=req.params.id;
        const student = await Student.findById(id);
        if(!student){
            return res.status(404).json({
                message:"student not found"
            })
        }
         res.status(200).json({
            data: student
        });
    } catch (error) {
        res.status(500).json({error});
    }
}

const updatebyid = async(req,res)=>{
    try {
        const id = req.params.id;
        const student = await Student.findByIdAndUpdate(id,req.body,{new:true,runValidators:true});
        if(!student){
            return res.status(404).json({
                message:"student not found"
            })
        } 
        res.status(200).json({
            data: student
        })
    } catch (error) {
        res.status(500).json({error});
    }
}

const deletebyid = async(req,res)=>{
    try {
        const id = req.params.id;
        const student = await Student.findByIdAndDelete(id);
        if(!student){
            return res.status(404).json({
                message:"student not found"
            })
        } 
         res.status(200).json({
            message: "Student deleted successfully",
            data: student
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}



module.exports = { newstud, readstud, readbyid, updatebyid, deletebyid };