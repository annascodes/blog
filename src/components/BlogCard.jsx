import Link from 'next/link'
import React from 'react'

const BlogCard = ({blog}) => {
    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure>
                    <img
                        src={blog.img}
                        alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">
                       <Link href={`blog/${blog._id}`} className='truncate'> {blog.title}  </Link>
                    </h2>
                    <div className="badge badge-secondary">{blog.author}</div>
                    <p className='truncate'> {blog?.body[0]?.content} </p>
                    <div className="card-actions justify-end">
                        <div className="badge badge-outline">{blog.lang}</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BlogCard
