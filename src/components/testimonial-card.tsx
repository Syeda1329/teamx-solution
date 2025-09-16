import React from 'react'
import { RiStarSFill } from "react-icons/ri";

export default function TestimonialCard({text1,text2,text3,name}:any) {
    return (
        <div className=' p-4 bg-gradient-to-l from-[#1d0629] to-[#2a1852] border border-gray-300 rounded-2xl inline-block w-full mb-12'>
            <div className='flex'>
                <RiStarSFill color='#F3903A' size={24} />
                <RiStarSFill color='#F3903A' size={24} />
                <RiStarSFill color='#F3903A' size={24} />
                <RiStarSFill color='#F3903A' size={24} />
                <RiStarSFill color='#F3903A' size={24} />
            </div>
            <p className='pt-10 text-[22px]'>
               {text1}
                <span className='text-[#F3903A]'>{text2}</span> {text3}</p>
            <h3 className='pt-9 text-[18px]'>{name}</h3>
        </div>
    )
}
