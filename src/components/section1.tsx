import React from 'react'

import ButtonOne from './button1'
import MyMarquee from './marquee'

export default function Section1() {
    return (
      <section
  className="w-full min-h-screen bg-cover bg-center bg-no-repeat flex flex-col items-center px-4"
  style={{ backgroundImage: "url('/group-1.webp')" }}
>
  <div className="text-center mt-24 sm:mt-32 md:mt-44 relative">
    <div className="text-center">
      <h2
        className="
          text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[72px]
          font-bold 
          bg-gradient-to-b from-[#FFFFFF] to-[#4F358C] bg-clip-text text-transparent 
          pb-6 leading-snug sm:leading-snug md:leading-tight lg:leading-tight pt-10
        "
      >
        TeamX Your Partner <br className="hidden sm:block" /> Digital
        Transformation
      </h2>
      <p className="text-sm sm:text-base md:text-lg leading-relaxed text-[#FFFFFF] max-w-3xl mx-auto">
        Achieve success and security with our expertise in website development,
        e-commerce store <br className="hidden md:block" />
        creation, mobile app development, and AI-powered digital marketing
        solutions!
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center pt-8 gap-4">
        <ButtonOne text="Get a Free Consultation" />
        <img
          src="/metric.png"
          alt=""
          className=""
        />
      </div>
    </div>
  </div>
  <div className="w-full mt-8">
    <MyMarquee />
  </div>
</section>
    )
}
