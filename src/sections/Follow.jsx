import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { followImages } from '@/constants';

gsap.registerPlugin(ScrollTrigger);

const Follow = () => {
   const sectionRef = useRef(null);

   useEffect(() => {
      const ctx = gsap.context(() => {
         gsap.from('.follow-title', {
            scrollTrigger: {
               trigger: sectionRef.current,
               start: 'top 85%',
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
         });

         gsap.from('.follow-item', {
            scrollTrigger: {
               trigger: '.follow-grid',
               start: 'top 85%',
            },
            y: 40,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            stagger: 0.08,
         });
      }, sectionRef);

      return () => ctx.revert();
   }, []);

   return (
      <section ref={sectionRef} className="pt-17.5 max-md:pt-14 max-sm:pt-11 max-xs:pt-7 pb-18.75 max-md:pb-14 max-sm:pb-11 max-xs:pb-7">
         <div className="cnt">
            <div className="mb-9 max-sm:mb-7 max-xs:mb-5 font-light text-5xl max-xs:text-4xl leading-[111%] text-center">
               <h2 className='follow-title'>Follow us on Instagram</h2>
            </div>
            <div className="follow-grid flex items-center max-sm:grid max-sm:grid-cols-2 gap-3.5 max-sm:gap-1.5">
               {followImages.map((item, index) => (
                  <a href="#" className="follow-item block group overflow-hidden" key={index}>
                     <img
                        className="group-hover:scale-110 transition-transform duration-500 w-full h-auto object-cover"
                        src={item}
                        alt="Image"
                     />
                  </a>
               ))}
            </div>
         </div>
      </section>
   );
};

export default Follow;
