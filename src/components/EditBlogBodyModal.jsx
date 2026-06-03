'use client'
import React, { useState } from 'react'

const EditBlogBodyModal = ({ setForm, hc }) => {
    const [data, setData] = useState(hc)
    return (
        <div>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            <button className="btn btn-info btn-xs tracking-wider" onClick={() => document.getElementById(`${hc.indx}-${hc.heading}`).showModal()}>Edit it.</button>
            <dialog id={`${hc.indx}-${hc.heading}`} className="modal">
                <div className="modal-box">
                    <form method="dialog">
                        {/* if there is a button in form, it will close the modal */}
                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>

                    <div className=' m-5'>
                        <h1 className='text-xs tracking-wide opacity-50 my-1'>Heading</h1>
                        <input onChange={(e) => setData({ ...data, heading: e.target.value })} defaultValue={hc.heading} type="text" name='heading' placeholder="Title" className="input w-full" />
                        <h1 className='text-xs tracking-wide opacity-50 my-1'>Content</h1>
                        <textarea onChange={(e) => setData({ ...data, content: e.target.value })} defaultValue={hc.content} className="textarea w-full" placeholder="Write content"></textarea>

                        <div className='flex justify-center  mt-2'>
                            <button onClick={() => {

                                // if (hc.heading === '' || hc.content === '') return
                                // setForm({ ...form, body: [...form.body, hc] })
                                // setHc({ heading: '', content: '' })

                                setForm(prev => {
                                    let tempBody = prev.body.filter((b, i) => i !== hc.indx)
                                    console.log('tempBody: ', tempBody )
                                    tempBody = [...tempBody, {heading:data.heading, content: data.content}]
                                    return { ...prev, body: tempBody }
                                })
                               

                            }} className='btn btn-wide btn-sm '>
                                Update it.
                            </button>
                        </div>
                    </div>
                    {/* <p className="py-4">Press ESC key or click on ✕ button to close</p> */}
                </div>
            </dialog>

        </div>
    )
}

export default EditBlogBodyModal
