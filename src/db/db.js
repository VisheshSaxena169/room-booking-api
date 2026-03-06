const mongoose=require('mongoose');

const connectDB= async()=>{

    await mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('Connected to DB')

    })
    .catch(err=>{
        console.log("Error connecting to DB")
        process.exit(1)
    });

}


module.exports=connectDB