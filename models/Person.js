import mongoose from 'mongoose';


const personSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,

    },
    work:{
        type:String,
        enum:['chef','waiter','manager'],
        required:true
    },
    Salary:{
        type:Number,
        required:true
    },
    mobile:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    address:{
        type:String
    }
})

//Create Person Model

const Person = mongoose.model('Person',personSchema);
export default Person;