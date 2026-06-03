'use client'
import BlogBodyContent from '@/components/BlogBodyContent'
import ImageUploadBtn from '@/components/ImageUploadBtn'
import TextInput from '@/components/TextInput'
import useApi from '@/lib/hooks/useApi'
import React, { useEffect, useState } from 'react'

const page = () => {
  const [formData, setFormData] = useState({ lang: 'en' })

  const [imageUrl, setImageUrl] = useState('')
  const [storedImgs, setStoredImgs] = useState([])

  const [coverImg, setCoverImg] = useState('')
  const [body, setBody] = useState([])
  const [hc, setHC] = useState({ heading: '', content: '' })
  const { request, data, loading, error } = useApi()

  const handleChange = (e) => {
    e.preventDefault()
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleAddBlog = () => {
    console.log({ ...formData, body, img: coverImg })
    request(`/api/addblog`, 'POST', { ...formData, body, img: coverImg })
  }

  useEffect(() => {
    if (!imageUrl) 
      return
    let oldList = JSON.parse(localStorage.getItem('imgUrls') || '[]')
    let updatedList = [...oldList, imageUrl]
    localStorage.setItem('imgUrls', JSON.stringify(updatedList))
    setStoredImgs(updatedList)
  }, [imageUrl])
  useEffect(() => {
    let imgslist = JSON.parse(localStorage.getItem('imgUrls') || '[]')
    setStoredImgs(imgslist)
  }, [])
  return (
    <div>
      <h1>Add blog</h1>
      <div>
        <div className='flex flex-row items-end gap-2 flex-wrap'>
          <TextInput title={'Title'} type={'text'} onChange={handleChange} />
          {/* <TextInput title={'Slug'} type={'text'} value={turnToSlug(formData?.title)} onChange={handleChange} /> */}
          <TextInput title={'Author'} type={'text'} onChange={handleChange} />
          <div className='mb-1'>
            {/* <h1 className='text-xs  font-semibold mb-3 mt-3'>Language</h1> */}
            <select onChange={(e) => {
              setFormData({ ...formData, [e.target.name]: e.target.value })
            }} defaultValue="Pick language" name='lang' className="select ">
              <option disabled={true}>Pick lang</option>
              <option value={'en'}>English</option>
              <option value={'es'} >Spanish</option>
              <option value={'fr'}>French</option>
              <option value={'de'}>German</option>
              <option value={'zh'}>Chinese</option>
            </select>
          </div>
        </div>

        <ImageUploadBtn setImageUrl={setImageUrl} />


        <div className='flex gap-3'>
          {
            storedImgs.map(i => (
              <button onClick={() => setCoverImg(i)} className=' relative cursor-pointer overflow-hidden rounded-2xl'>
                <img key={i} src={i} className='w-50 object-contain ' alt="" />
                {coverImg === i && <span className=' absolute top-2 right-2 badge badge-info badge-sm rounded-box'> selected </span>}

              </button>
            ))
          }

        </div> 

        <div>
          <div className='flex flex-col gap-4 mt-3'>
            {
              body.map((c, indx) => (
                <div className="collapse bg-base-100 border border-base-300">
                  <input type="radio" name="my-accordion-1" defaultChecked />
                  <div className="collapse-title font-semibold">{c.heading}</div>
                  <div className="collapse-content text-sm">{c.content}</div>
                </div>
              ))
            }
          </div>


          <div className=' border m-2 p-5  md:w-1/2 md:mx-auto'>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Heading</legend>
              <input onChange={(e) => setHC({ ...hc, heading: e.target.value })} value={hc?.heading} type="text" className="input w-full" placeholder="Type here" />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Content</legend>
              <textarea onChange={(e) => setHC({ ...hc, content: e.target.value })} value={hc?.content} className="textarea w-full" placeholder="Content"></textarea>
            </fieldset>
          </div>


          <div className='flex justify-center'>
            <button onClick={() => {
              setBody([...body, hc])
              setHC({ heading: '', content: '' })
            }

            } className='btn btn-outline btn-neutral btn-xs'>
              Add more
            </button>
          </div>

        </div>



        <button onClick={handleAddBlog} className='btn  mt-5 w-full btn-neutral  text-sm'>
          {loading ? <span className='loading loading-dots '></span> : 'Add'}
        </button>

        <pre>
          {JSON.stringify({ ...formData, body, img: coverImg }, null, 10)}
        </pre>
        <pre>
          data: {JSON.stringify(data, null, 10)}
        </pre>

      </div>

    </div>
  )
}

export default page
