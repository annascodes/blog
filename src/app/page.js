import BlogCard from "@/components/BlogCard";
import { dbConnect } from "@/lib/dbConnection";
import Blog from "@/lib/models/blog.model";
import Image from "next/image";



export const revalidate = 3600;
export default async function Home() {
  await dbConnect()
  const blogs = await Blog.find()
  const processed = JSON.parse(JSON.stringify(blogs))
  return (
    <div className="p-2">
      <h1>
        Home
       <div className="flex flex-row item-center flex-wrap gap-2">
         {
          processed.map((b, indx) => (
            <BlogCard key={b._id} blog={b} />
          ))
        }
       </div>
      </h1>
    </div>
  );
}
