import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
//const mongoURL = process.env.MONGODB_URL_LOCAL;
const mongoURL = process.env.MONGODB_URL;

mongoose.connect(mongoURL,{
     useNewUrlParser:true,
     useUnifiedTopology :true
})

const db=mongoose.connection;

db.on('disconnected',()=>{
    console.log('MongoDB disconnected');
});

db.on('connected',()=>{
    console.log('connected to MongoDB server');
});

db.on('error',(err)=>{
    console.log('MongoDB connection error:',err);
});

export default db;