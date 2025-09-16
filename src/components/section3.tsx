import React from 'react'
import ButtonTwo from './button2'
import Heading from './heading'
import TestimonialCard from './testimonial-card'
import Marquee from 'react-fast-marquee'

export default function Section3() {
  return (
    <section className='my-9'>
      <div className="text-center container mx-auto w-[1700px] mt-50 py-10 px-35">
        <div>
          <ButtonTwo text={"Client Say"} />
          <Heading className="!pb-0" text={"Client Testimonials"} />
          <p className='text-[#FFFFFF]'>Retro is rating 4.9/5 with over 3000+ reviews online.</p>
        </div>
        <div className='grid grid-cols-12 lg:gap-10 testimonials relative max-w-7xl mx-auto mt-30'>
          <div className='col-span-4 '>
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
           
          </div>
          <div className='col-span-4 '>
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
           
          </div>
          <div className='col-span-4 '>
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
              <TestimonialCard text1={`"Incredible SaaS innovation – simplified tasks, increased efficiency`}
                text2={` A game-changer`}
                text3={`for our business success."`}
                name={"Mohammed Al Kaabi"} />
           
          </div>
        </div>
      </div>
    </section>
  )
}
