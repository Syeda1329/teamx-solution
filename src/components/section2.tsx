import React from 'react'
import ButtonTwo from './button2'
import Heading from './heading'
import MyMarquee from './marquee'
import Card from './card'


export default function Section2() {
  return (
    <section className='my-20'>
        <div className="text-center container mx-auto w-[1700px]">
        
                        <div className='text-center '>
                            <ButtonTwo text={"Service"}/>
                           <Heading text={"What We Do"}/>
                            
                        </div>
                  <div className='grid grid-cols-12 gap-10'>
                    <div className='lg:col-span-3 col-span-12'>
                       <Card text={"Website Development "}/>
                    </div>
                    <div className='lg:col-span-3 col-span-12'>
                       <Card text={"Mobile App Development"}/>
                    </div>
                    <div className='lg:col-span-3 col-span-12'>
                       <Card text={"Digital Store Development"}/>
                    </div>
                    <div className='lg:col-span-3 col-span-12'>
                       <Card text={"Digital Marketing Services"}/>
                    </div>
                      
              
        </div>
                    </div>
    </section>
  )
}
