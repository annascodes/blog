'use client'
import BForm from '@/components/BForm'
import useApiReq from '@/lib/hooks/useApi'
import React, { useState } from 'react'

const Page = () => {
    const [form, setForm] = useState({ lang: 'en', body: [] })
    const { request, data, loading, err } = useApiReq()
    const handleUpload = () => {
        console.log('form: ', form)
        request(`/api/addblog`, 'POST', form)
    }
    return (
        <div>
            <BForm  />
            <pre className='text-xs text-yellow-400 tracking-wider'>
                data: {JSON.stringify(data, null, 10)}
            </pre>

        </div>
    )
}

export default Page
