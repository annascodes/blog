"use client";

import { CldUploadWidget } from "next-cloudinary";
import { useEffect, useState } from "react";

export default function ImageUploadBtn({ setStoredImgs }) {

    const [imageUrl, setImageUrl] = useState('')

    useEffect(() => {
        if (!imageUrl) return

        const storedImgs = JSON.parse(localStorage.getItem('imgUrls') || '[]')
        const updStoredImgs = [...storedImgs, imageUrl]
        localStorage.setItem('imgUrls', JSON.stringify(updStoredImgs))
    }, [imageUrl])
    return (
        <CldUploadWidget
            uploadPreset="ml_default"
            onSuccess={(result) => {
                const url = result.info.secure_url;

                setImageUrl(url);
                setStoredImgs(prev=>[...prev, url])
            }}
        >
            {({ open }) => (
                <button className="file-input p-2 mb-2" type="button" onClick={() => open()}>
                    Upload Image
                </button>
            )}
        </CldUploadWidget>
    );
}