import mongoose from'mongoose';
const userSchema=new mongoose.Schema(
    {
        userName:{
            type: String,
            required:true,
            unique:true,
            lowercase:true
        },
        password :{
            type: String,
            required :true,

        }
    ,
    email:{
        type: String,
        required : true,
        unique: true
    },
    photo :{ 
         imageUrl: String,  // s here we are storing the image on cloudinary good and cheap CDN and storing the path of the image here in DB.
        required: false,
    }


})