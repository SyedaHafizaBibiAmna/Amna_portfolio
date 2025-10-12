"use client";

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from "framer-motion";

export const HeroSection = () => {
  const [currentText, setCurrentText] = useState(0);
  const texts = ['Syeda Hafiza Bibi Amna', 'Web Developer'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <section>
        <div className='grid grid-cols-1 sm:grid-cols-12'>
            <motion.div
             initial={{opacity: 0, scale: 0.5 }}
              animate={{opacity : 1, scale:1}}
               transition={{duration: 0.5}}
                className='col-span-8 place-self-center text-center sm:text-left justify-self-start'>
        <h1 className='text-white mb-4 text-4xl sm:text-5xl lg:text-8xl lg:leading-normal font-extrabold'>
          <span className='text-transparent bg-clip-text bg-gradient-to-r from-slate-500 to-slate-700'>
            Hello, I&apos;m {""}
            </span>
            <br></br>
            <span className="text-white">
              {texts[currentText]}
            </span>
         
          </h1>
    <p className='text-[#ADB7BE] text-base sm:text-lg lg:text-xl '>
    &apos;Passionate beginner Web Developer eager to Learn, Create, and Grow in the World of Front-End and Back-End Development.&apos;
    </p>
    <div>
      <button
       onClick={() => window.open('https://mail.google.com/mail/?view=cm&fs=1&to=bibiamna002@gmail.com', '_blank')}
       className='px-6 py-3 w-full sm:w-fit rounded-full mr-4 bg-gradient-to-br from-slate-300 via-slate-500 hover:bg-slate-200 text-white'>Hire Me</button>
      <button 
  onClick={() => window.open('/SYEDA HAFIZA BIBI AMNA-cv-dev.pdf')}
  className='px-1 py-1 w-full sm:w-fit rounded-full bg-gradient-to-br from-slate-300 via-slate-500 hover:bg-slate-800 text-white mt-3'
>
  <span className='block bg-[#121212] hover:bg-slate-800 rounded-full px-5 py-2'>Download CV</span>
</button>
    </div>
    </motion.div>
<motion.div
initial={{ opacity: 0, scale: 0.5 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.5 }}
 className='col-span-4 place-self-center mt-4 lg:mt-0'>
<div className='rounded-full bg-slate-800 w-[250px] h-[250px] lg:w-[400px] lg:h-[400px] relative'>
<Image 
src="/images/4.png"
alt='hero image'
className='absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2'
width={400}
height={400}
/>
</div>
</motion.div> 

    </div>
    </section>
  )
}
export default HeroSection