import React from 'react'

export default function Heading({text , className} :any) {
  return (
       <h2 className={`text-[60px] font-bold bg-gradient-to-b from-[#FFFFFF] to-[#4F358C] bg-clip-text text-transparent pb-6 leading-20 pt-3 ${className}`}> {text}</h2>
  )
}
