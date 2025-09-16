import React from 'react'
// Button.jsx


export default function ButtonTwo({ text, classname = "" }: any) {
  return (
    <button className="inline-flex items-center px-6 py-3 rounded-full 
bg-gradient-to-b from-[#400D6C] to-[#13051b] text-white gap-3 text-[20px] border border-gray-300 ">
    <img src="/frame.png" alt="" />
      {text}
     
    </button>
  );
}