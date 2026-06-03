'use client'
import React, { useEffect, useState } from 'react'
import ImageUploadBtn from './ImageUploadBtn'
import { MdCheckBox } from "react-icons/md";
import { MdCheckBoxOutlineBlank } from "react-icons/md";
import EditBlogBodyModal from './EditBlogBodyModal';
import useApiReq from '@/lib/hooks/useApi';
import { redirect } from 'next/navigation';
import ShowBlog from './ShowBlog';


const BForm = ({ preBuilt = null }) => {
    const [form, setForm] = useState({ lang: 'en', body: [] })
    const { request, data, loading, err } = useApiReq()

    const [storedImgs, setStoredImgs] = useState([])
    const [hc, setHc] = useState({ heading: 'Pakistan a peacemaker', content: 'Pakistan is taking part in geostability affairs and becoming a peace maker.' })
    const [editHc, setEditHc] = useState({ indx: '', heading: '', content: '' })


    const handleChange = (e) => {
        e.preventDefault()
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const handleUpload = () => {

        if (preBuilt) {
            console.log('form not preBuilt: ', form)
            request(`/api/addblog`, 'PUT', form)
        }
        else {
            console.log('preBuilt: ', form)
            request(`/api/addblog`, 'POST', form)
        }

    }
    useEffect(() => {
        const imgsList = JSON.parse(localStorage.getItem('imgUrls') || '[]')
        setStoredImgs(imgsList)
        if (preBuilt) {
            setForm(preBuilt)
            console.log('preBuilt:', preBuilt)
        }

    }, [])

    useEffect(() => {
        if (data)
            redirect(`/blog/${data?._id}`)
    }, [data])


    return (
        <div className='flex'>
            <div className='md:w-1/2 border border-stone-200 p-5 flex flex-col gap-2'>
                <h1 className='text-xs tracking-wide opacity-50'>Title</h1>
                <input onChange={handleChange} type="text" name='title' defaultValue={form?.title} placeholder="Title" className="input w-full" />

                <h1 className='text-xs tracking-wide opacity-50 my-1'>Author</h1>
                <input onChange={handleChange} type="text" name='author' defaultValue={form?.author} placeholder="Author" className="input w-full" />

                <h1 className='text-xs tracking-wide opacity-50 my-1'>Language</h1>
                <select onChange={handleChange} name='lang' defaultValue="Pick language" className="select">
                    <option disabled={true}>Pick lang</option>
                    <option value={'en'}>English</option>
                    <option value={'fr'}>French</option>
                    <option value={'de'}>German</option>
                </select>

                <h1 className='text-xs tracking-wide opacity-50 my-1'>Upload Image to cloudinay</h1>
                <ImageUploadBtn setStoredImgs={setStoredImgs} />
                <div>
                    <h1 className='text-xs tracking-wide opacity-50 mt-1 mb-3'>Select cover image from recent</h1>
                    <div className='flex flex-row flex-wrap items-center  gap-2  '>
                        {
                            storedImgs.map(i => (
                                <button
                                    onClick={(e) => setForm({ ...form, img: i })}
                                    className='relative w-46 h-46 overflow-hidden rounded-2xl '>
                                    <img src={i} className='w-full h-full object-cover cursor-pointer' alt="" />
                                    <div className='absolute top-2 right-2 text-white text-3xl cursor-pointer '>
                                        {
                                            form?.img === i ? <MdCheckBox /> : <MdCheckBoxOutlineBlank />
                                        }
                                    </div>
                                </button>
                            ))
                        }
                    </div>

                </div>



                <h1 className='text-xs tracking-wide opacity-50 my-1'>Blog body</h1>
                <div className='flex flex-col gap-2'>
                    {
                        form?.body.map((b, indx) => (
                            <div className=''>
                                {/* <button onClick={() => setEditHc({ indx, heading: b.heading, content: b.content })}
                                className='ml-5 btn btn-info btn-xs cursor-pointer'>edit</button> */}
                                <EditBlogBodyModal key={`${indx}-${b.heading}`} setForm={setForm} hc={{ indx, heading: b.heading, content: b.content }} />
                                <div key={b.heading} className="collapse collapse-arrow bg-base-100 border border-base-300">
                                    <input type="radio" name="my-accordion-2" defaultChecked />
                                    <div className="collapse-title font-semibold">
                                        {b.heading}
                                        {/* <EditBlogBodyModal/> */}

                                    </div>
                                    <div className="collapse-content text-sm">{b.content} </div>
                                </div>
                            </div>
                        ))
                    }

                </div>

                <div className='border border-dashed border-stone-500 p-4'>
                    <h1 className='text-xs tracking-wide opacity-50 my-1'>Heading</h1>
                    <input onChange={(e) => setHc({ ...hc, heading: e.target.value })} value={hc.heading} type="text" name='heading' placeholder="Title" className="input w-full" />
                    <h1 className='text-xs tracking-wide opacity-50 my-1'>Content</h1>
                    <textarea onChange={(e) => setHc({ ...hc, content: e.target.value })} value={hc.content} className="textarea w-full" placeholder="Write content"></textarea>

                    <div className='flex justify-center  mt-2'>
                        <button disabled={hc.heading === '' || hc.content === ''} onClick={() => {
                            if (hc.heading === '' || hc.content === '') return
                            setForm({ ...form, body: [...form.body, hc] })
                            setHc({ heading: '', content: '' })
                        }} className='btn btn-wide btn-sm '>
                            Add this
                        </button>
                    </div>
                </div>


                <button onClick={handleUpload} className='btn w-full btn-neutral btn-outline mt-10'>
                    {loading ? <span className='loading loading-dots'></span> : preBuilt ? 'Update blog' : ' Upload Blog'}
                </button>


                {/* 
            <pre className='text-xs text-blue-400 tracking-wider'>
                {JSON.stringify(storedImgs, null, 10)}
            </pre> */}

                <pre className='text-xs tracking-wider'>
                    form:{JSON.stringify(form, null, 10)}
                </pre>
                <pre className='text-xs tracking-wider'>
                    preBuilt:{JSON.stringify(preBuilt, null, 10)}
                </pre>
            </div>
            <div className='md:w-1/2 '>
             <ShowBlog blog={form} />
            </div>
        </div>
    )
}

export default BForm
