import React from 'react'

const TextInput = ({ title, type, value, onChange, }) => {
    return (
        <div>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">{title} </legend>
                <input
                    onChange={onChange}
                    type={type}
                    defaultValue={value}
                    name={title?.toLowerCase()}
                    className="input  min-w-96"
                    placeholder="Type here" />
                {/* <p className="label">Optional</p> */}
            </fieldset>
        </div>
    )
}

export default TextInput
