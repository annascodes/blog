import BlogForm from '@/components/BlogForm'
import { dbConnect } from '@/lib/dbConnection'
import Blog from '@/lib/models/blog.model'
import React from 'react'

const Page = async ({ params }) => {

    const { id } = await params
    await dbConnect()
    const blog = await Blog.findById(id)

    let processedBlog = JSON.parse(JSON.stringify(blog))

    return (
        <div>
            {/* <pre className='text-xs tracking-wider'>
                {JSON.stringify(blog, null, 10)}
               
            </pre> */}

             <BlogForm preBuilt={processedBlog} />
        </div>
    )
}

export default Page
