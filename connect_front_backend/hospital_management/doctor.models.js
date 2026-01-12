import mongoose from 'mongoose';
const doctorSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    qualification:{
        type:String,
        required:true,
    },
    phone:{
        type:Number,
        required:true,
    },
    salary:{
        type:String,
        required:true
    },
    experience:{
        Type:Number,
        default:0,
    },
    worksInHospitals:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Hospital",
        },
    ]
},{timeStamps:true})
export const Doctor=mongoose.model("Doctor",doctorSchema)
