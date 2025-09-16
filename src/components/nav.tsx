import Link from 'next/link'
import React from 'react'

export default function Nav() {
  return (
    <nav>
      <ul className='flex gap-12 justify-center text-[16px] '>
        <li className='cursor-pointer'> <Link href={"#"}>Home</Link></li>
        <li className='cursor-pointer'> <Link href={"/services"}>Our Services</Link></li>
        <li className='cursor-pointer'> <Link href={"#"}>Success Stories</Link></li>
        <li className='cursor-pointer'> <Link href={"#"}>TeamX Blog</Link></li>

      </ul>
    </nav>
  )
}
