import React from 'react'

export default function Section4() {
    return (
        <section className='my-20'>
            <div className="text-center container mx-auto w-[1700px] bg-gradient-to-r from-[#4318a780] to-[#20122d80] p-20 rounded-2xl border">
                <div className='flex justify-between'>
                    <h3 className='text-7xl leading-21 font-medium '>
                        Why Choose Us?<br />
                        (Why TeamX?)
                    </h3>
                    <p className="line-clamp-3 w-[400px] text-start">
                        Total of all clients around the world who have collaborated with us.We have received various awards with prayers and efforts
                    </p>
                </div>

                <div className='flex justify-between pt-30'>
                    <div>
                        <p className='text-[68px]'>$8M+</p>
                        <h4>Money Raised</h4>
                    </div>
                    <div>
                        <p className='text-[68px]'>400+</p>
                        <h4>Money Raised</h4>
                    </div>
                    <div>
                        <p className='text-[68px]'>$8M+</p>
                        <h4>Unicorn Award</h4>
                    </div>
                    <div>
                        <p className='text-[68px]'>$8M+</p>
                        <h4>Project Complete</h4>
                    </div>
                </div>
            </div>


        </section>
    )
}
