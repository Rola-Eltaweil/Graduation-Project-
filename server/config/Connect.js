
import mongoose from "mongoose";
const Connectiondb=async()=>{
  try{
   const connect = mongoose.connect(process.env.MONGOOSE_CONNECTION_URL);
   if(connect){
    return console.log("connection DB succesfully")
   }
  }catch(err){
    console.log(err)
  }
}

export default Connectiondb