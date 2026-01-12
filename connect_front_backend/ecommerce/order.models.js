import mongoose from 'mongoose';

const oredrItemSchema=new mongoose.Schema({
    productId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Product",
    },
    quantity:{
        type:Number,
        required:true,
    }

})
const orderSchema =new mongoose.Schema(
    {
        orderPrice:{
            type:Number,
        },
        customer:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
        },
        oderItems:{
            type:[oredrItemSchema] 
        },
        status:{
            type:String,
            enum:["PENDING","CANCELLED","DELEIVERED"],
            default:"PENDING",
        }
    },{timeStamps:true})
export const Order = mongoose.model("Order",orderSchema)