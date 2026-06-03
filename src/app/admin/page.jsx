import BlogTable from '@/components/BlogTable'
import { dbConnect } from '@/lib/dbConnection'
import Blog from '@/lib/models/blog.model'
import React from 'react'

const page = async () => {
  await dbConnect()
  const blogs = await Blog.find()
  const processed = JSON.parse(JSON.stringify(blogs))
  return (
    <div>
      <h1>Admin homepage</h1>

      <BlogTable blogs= {processed} />

    </div>
  )
}

export default page
