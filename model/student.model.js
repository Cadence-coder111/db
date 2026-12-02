const mongoose = require("mongoose")

const studentSchema = mongoose.Schema({
    firstName:{type:String, require:true, minLength:3},
    lastName:{type:String, require:true, minLength:3},
    matricNo:{type:Number,require:true,unique:true},
    email:{type:String,require:true,unique:true},
    gender:{type:String,require:true,enum:['male','female']},
    phone:{type:String,unique:true,minLength:10,maxLength:14},
    NOK:{type:String,require:true,minLength:3},
    verificationStatus:{type:Boolean,require:true,default:false},
})

const studentModel = mongoose.model("studentInfo",studentSchema);

module.exports = studentModel