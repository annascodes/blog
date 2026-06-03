 "use client";

import { CldUploadWidget } from "next-cloudinary";

export default function ImageUploadBtn({ setImageUrl }) {
    return (
        <CldUploadWidget
            uploadPreset="ml_default"
            onSuccess={(result) => {
                const url = result.info.secure_url;
             
                setImageUrl(url);  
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