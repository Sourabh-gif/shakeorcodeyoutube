import dotenv from "dotenv";
import  connectDB  from "./db/index.js";

dotenv.config({
    path:"./env"
});

connectDB();


 


// import express from "express";
// const app = express();



// ( async()=>{
//     try{
//       await mongoose.connect(`${PROCESS.env.MONGO_URI}/${DB_NAME}`)
//       app.once("listening",()=>{
//         console.log(`Server is running on port ${PROCESS.env.PORT}`)
//         throw new Error("Server is running on port 3000")
//       })
//       app.listen(PROCESS.env.PORT, ()=>{
//         console.log(`Server is running on port ${PROCESS.env.PORT}`)
//       })
//     }
//     catch(err){
//         console.log(err)
//         throw new Error("Error while connecting to the database")
//     }

// })()