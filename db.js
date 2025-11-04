import mongoose from 'mongoose';

//const mongoURL = 'mongodb://localhost:27017/hotels';
const mongoURL = 'mongodb+srv://sridhar:sridhar9710@cluster0.fzej245.mongodb.net/';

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