import Link from 'next/link'
import React from 'react'

const BlogTable = ({ blogs }) => {
    return (
        <div>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead>
                        <tr>

                            <th>Name</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>Lang Color</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {blogs.map((b, indx) => (
                            <tr className="bg-base-200">
                                <th>{++indx}</th>
                                <td>{b.title}</td>
                                <td>{b.author}</td>
                                <td>{b.lang}</td>
                                <td>
                                    <Link href={`/blog/edit/${b._id}`} className='link text-sm'>
                                    edit
                                    </Link>
                                </td>
                            </tr>
                        ))}


                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default BlogTable
