import monggose from 'mongoose';
const patientSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,

    },
    password:{
        type:String,
        required:true,
    },
    diagnosedWith:{
        type:String,
        required:true,
    },
    gender:{
        type:String,
        enum:["MALE","FEMALE","OTHER"],
        required:true,
    },
    age:{
        type:Number,
        required:true,
    },
    bloodGroup:{
        type:String,
        required:true,
    },
    admittedIn:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Hospital",
    },
    phone:{
        type:Number,
        required:true,
    },
    DOB:{
        type:Date,
        required:true,
    }
},{timeStamps:true})
export const Patient=mongoose.model("Patient",patientSchema)