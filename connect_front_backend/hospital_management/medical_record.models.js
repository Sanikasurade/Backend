import mongoose from 'mongoose';
const medicalRecordSchema=new mongoose.Schema({
name:{
    
}
},{timeStamps:true})
export const MedicalRecord = mongoose.model("MedicalRecord",medicalRecordSchema)