import Link from 'next/link'
import React from 'react'

const layout = ({ children }) => {

    const linkCss = 'btn btn-neutral btn-outline btn-sm'
    return (
        <div className='m-1'>
            <div className='flex flex-row gap-2   '>
                <Link className={linkCss} href={'/admin'}>  All </Link>
                <Link className={linkCss} href={'/admin/addblog'}>  Add </Link>
                <Link className={linkCss} href={'/admin/createblog'}>  Create blog. </Link>
            </div>

            {children}

        </div>
    )
}

export default layout
