import mongoose from "mongoose"

const connectDB=async ()=>{
    try {
    const conn = await mongoose.connect(process.env.MONG_URI)
        console.log(`db connact : ${conn.connection.host}`)
    } catch (error) {
        console.log(error)
    }

} 

export default connectDB