import  mongoose from 'mongoose'

export const dbConnect= async()=>{
    console.log('MONGO_URI : ', process.env.MONGO_URI)
    if(mongoose.connection.readyState>=1)
        console.log('----- db connected')
    try {
        await mongoose.connect(process.env.MONGO_URI)
    } catch (error) {
        console.log(' ----- err in db connected')
        console.log(error)
    }
}