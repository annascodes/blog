import ShowBlog from '@/components/ShowBlog'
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

            // </pre> */}

            <ShowBlog blog={processedBlog} />
            {/* <div className='relative w-full border h-80 overflow-hidden'>
                <img src={processedBlog.img} className='w-full h-full object-cover' alt="" />

                <div className='absolute top-0 w-full h-82 flex flex-col justify-center items-center'>
                    <div className='text-5xl font-bold text-white p-3'>
                       <h1> {blog.title}</h1>
                       <h1 className='text-sm font-medium text-center'> by {blog.author}</h1>
                       <h1 className='text-sm font-medium text-center'> {blog.lang}</h1>

                    </div>
                </div>
            </div>

            {
                processedBlog.body.map((b,indx)=>(
                    <div className='p-5'>
                       <h1 className='text-xl font-semibold'> {b.heading}</h1>
                        {b.content}
                    </div>
                )
                )
            } */}

        </div>
    )
}

export default Page
