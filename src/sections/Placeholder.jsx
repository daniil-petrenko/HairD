import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


import { placeholder1 } from '@/assets';
import React from 'react';

gsap.registerPlugin(ScrollTrigger);

const Placeholder = () => {
   const sectionRef = useRef(null);

   useEffect(() => {
      const ctx = gsap.context(() => {
         gsap.from(".about-subtitle", {
            scrollTrigger: {
               trigger: sectionRef.current,
               start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power3.out",
         });

         gsap.from(".about-title", {
            scrollTrigger: {
               trigger: ".about-title",
               start: "top 80%",
            },
            y: 60,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.08,
         });

         gsap.from(".about-text", {
            scrollTrigger: {
               trigger: ".about-text-wrapper",
               start: "top 80%",
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.2,
         });

         gsap.from(".about-image", {
            scrollTrigger: {
               trigger: ".about-image",
               start: "top 85%",
            },
            scale: 1.1,
            opacity: 0,
            duration: 1.2,
            ease: "power3.out",
         });

         gsap.from(".about-counter", {
            scrollTrigger: {
               trigger: ".about-counter",
               start: "top 85%",
            },
            scale: 0.8,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)",
         });

      }, sectionRef);

      return () => ctx.revert();
   }, []);


   return (
      <section ref={sectionRef} className='pt-18.75 max-md:pt-15 max-sm:pt-12 pb-20 max-md:pb-15 max-sm:pb-12 max-xs:pt-7 max-xs:pb-7'>
         <div className="cnt">
            <div className='flex max-sm:flex-col max-sm:gap-5 gap-12 mb-12 max-sm:mb-10 max-xs:mb-7'>
               <div className='about-subtitle font-secondary font-medium leading-[167%] uppercase text-secondary mt-4.25'>About me</div>
               <h2 className='about-title font-light leading-[86%] text-8xl max-w-132.5 max-md:text-6xl max-sm:text-5xl max-xs:text-4xl'>Dummy Placeholder</h2>
            </div>
            <div className='flex items-center justify-between gap-23.75 max-lg:gap-13 max-md:flex-col-reverse max-md:gap-8'>
               <div className='flex-1'>
                  <img className='about-image w-full h-auto object-cover' src={placeholder1} alt="Image" />
               </div>
               <div className='about-text-wrapper flex-[0_0_31.3%]'>
                  <div className='about-text font-secondary font-medium leading-[167%] text-secondary mb-7.5 max-xs:mb-4'>
                     <p>But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expou.</p>
                  </div>
                  <div className='about-text font-secondary font-medium leading-[167%] text-secondary mb-7.5 max-xs:mb-4'>
                     <p>Expound the actual teachings of the great explorer of the truth, the master-builder of human.   </p>
                  </div>
                  <div className='flex gap-7 pl-7.75 py-5.25 border-l border-[#d9d9d9]'>
                     <span className='about-counter font-light text-8xl leading-[88%] max-sm:text-6xl'>5+</span>
                     <span className='font-secondary font-medium leading-[113%] max-w-31.5 uppercase text-secondary mb-1.25'>Years of experience</span>
                  </div>
               </div>
            </div>
         </div>
      </section>
   )
};

export default Placeholder;
