'use client'
import useApiReq from '@/lib/hooks/useApi'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

const BlogTable = ({ blogs }) => {
    const [allBlogs, setAllBlogs] = useState(blogs)
    const { request, data, loading, err } = useApiReq()
    const [lang, setLang] = useState('')

    useEffect(() => {
        request(`api/blogs?lang=${lang}`, 'GET')
    }, [lang])
    useEffect(() => {
        if (data) setAllBlogs(data)
    }, [data])
    return (
        <div>
            {loading && <span className='loading loading-dots'></span>}

            <div className='flex justify-end'>
                <select onChange={(e) => setLang(e.target.value)} name='lang' defaultValue="Pick language" className="select">
                    <option disabled={true}>Pick lang</option>
                    <option value={''}>All</option>
                    <option value={'en'}>English</option>
                    <option value={'fr'}>French</option>
                    <option value={'de'}>German</option>
                </select>
            </div>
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
                        {allBlogs.map((b, indx) => (
                            <tr className="bg-base-200">
                                <th>{++indx}</th>
                                <td>
                                    <Link href={`/blog/${b._id}`} target='_blank' className='underline underline-offset-4 '>
                                        {b.title}
                                    </Link>
                                </td>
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
            <pre className='text-xs tracking-wider'>
                {JSON.stringify(data, null, 10)}
            </pre>

        </div>
    )
}

export default BlogTable
