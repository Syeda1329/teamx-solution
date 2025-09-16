import React from 'react'
// Button.jsx
import { GoArrowRight } from "react-icons/go";

export default function ButtonOne({ text, classname = "" }: any) {
  return (
    <button className="inline-flex items-center px-6 py-3 rounded-full 
bg-gradient-to-b from-[#400D6C] to-[#13051b] text-white gap-4 text-[18px] border border-gray-300 ">
      {text}
      <GoArrowRight fontSize={"font-bold"}/>
    </button>
  );
}

