import React from 'react'
import Nav from './nav'
import { GoArrowRight } from "react-icons/go";
import Button from './button1';
import ButtonOne from './button1';


export default function Header() {
  return (
    <header>
      <div className='grid grid-cols-12 container mx-auto w-[1700px] items-center mt-9'>
        <div className='col-span-3'>
          <img src="/teamxlogo.png" alt="" />

        </div>
        <div className='col-span-6 '>
          <Nav />
        </div>
        <div className="col-span-3">
          <ButtonOne text="Contact Us" classname="px-4 py-2 text-sm justify-end" />
        </div>
      </div>

    </header>
  )
}
