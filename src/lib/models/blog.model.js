import mongoose from 'mongoose'

const blogSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true, 
    },
    author: {
        type: String,
        required: true,

    },
    img:{
        type: String, 
        default: 'https://images.unsplash.com/photo-1780042426982-cb794203ea1d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
    },
    body: [{
        img:String,
        heading: String,
        content: String,
    }],
    lang: {
        type: String,
        enum: ['en', 'es', 'fr', 'de', 'zh'],
        default: 'en'
    }

}, { timestamps: true })

const Blog = mongoose.models.Blog || mongoose.model('Blog', blogSchema)
export default Blog;

/* 
English - en,
Spanish - es,
French - fr,
German - de,
Chinese - zh
*/