import React from 'react'
import FormErrorText from '../form/FormErrorText'

export const DisplayKeyValue: React.FC = ({
    label,
    required,
    error,
    id,
    value,
}) => {

    return (
        <div className="w-full">
            <div className='grid grid-cols-2'>
                <label htmlFor={id} className="block text-stone-950 mb-1 text-sm">
                    {label}
                    {required && <span className="text-orange-550">*</span>}
                </label>
                <label htmlFor={id} className="block font-semibold mb-1 text-sm">
                    {value}
                </label>
            </div>
            <FormErrorText message={error ?? undefined} />
        </div>
    )
}
