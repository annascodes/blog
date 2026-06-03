import React, { useState } from 'react'
import TextInput from './TextInput'

const BlogBodyContent = ({content, setContent}) => {
    const [data, setData] = useState({heading: '', content: ''})
    
    return (
        <div>
            {/* adding heading and content  */}
            <div>
                {
                    content?.map((c, indx) => (
                        <div key={indx} className=' border m-2 p-5  md:w-1/2 md:mx-auto'>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Heading</legend>
                                <input onChange={(e)=>setData({...data, heading:e.target.value} )} type="text" className="input w-full" placeholder="Type here" />
                            </fieldset>
                            <fieldset className="fieldset">
                                <legend className="fieldset-legend">Content</legend>
                               <textarea onChange={(e)=>setData({...data, content:e.target.value} )} className="textarea w-full" placeholder="Content"></textarea>
                            </fieldset>
                           
                        </div>
                    ))
                }
            </div>
           <div className='flex justify-center '>
              <button onClick={()=>setContent(prev=>[...prev, { heading: '', content: '' }])} className='btn btn-outline btn-neutral btn-xs'>
                                Add more
                        </button>
           </div>

        </div>
    )
}

export default BlogBodyContent


/* 

## Error Type
Runtime ReferenceError

## Error Message
content is not defined


    at BlogBodyContent (file://C:/Users/Ma/Desktop/tasks/task1/.next/dev/static/chunks/src_073hac2._.js:133:23)
    at page (src/app/admin/addblog/page.jsx:73:9)

## Code Frame
  71 |
  72 |         </div>
> 73 |         <BlogBodyContent content={content} se...
     |         ^
  74 |         <button onClick={handleAddBlog} class...
  75 |           Add
  76 |         </button>

Next.js version: 16.2.7 (Turbopack)

*/