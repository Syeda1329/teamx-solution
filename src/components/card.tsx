import React from 'react'

export default function Card({text} : any) {
  return (
    <div  className='relative '>
        <img src="/service-image.png" alt="" className='w-full'/>
       <h3 className='absolute bottom-4 text-[32px] w-full p-8'> {text} </h3>
    </div>
  )
}
