import React from 'react'

const ShowBlog = ({blog}) => {
    return (
        <div>
            <div className='relative w-full border h-80 overflow-hidden'>
                <img src={blog.img} className='w-full h-full object-cover' alt="" />

                <div className='absolute top-0 w-full h-82 flex flex-col justify-center items-center'>
                    <div className='text-5xl font-bold text-white p-3'>
                        <h1> {blog.title}</h1>
                        <h1 className='text-sm font-medium text-center'> by {blog.author}</h1>
                        <h1 className='text-sm font-medium text-center'> {blog.lang}</h1>

                    </div>
                </div>
            </div>

            {
                blog.body.map((b, indx) => (
                    <div className='p-5'>
                        <h1 className='text-xl font-semibold'> {b.heading}</h1>
                        {b.content}
                    </div>
                )
                )
            }
        </div>
    )
}

export default ShowBlog
