import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Button from '@/components/Button';

gsap.registerPlugin(ScrollTrigger);

const Book = () => {
   const sectionRef = useRef(null);

   useEffect(() => {
      const ctx = gsap.context(() => {
         gsap.from('.book-title', {
            scrollTrigger: {
               trigger: sectionRef.current,
               start: 'top 85%',
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08,
         });

         gsap.from('.book-btn', {
            scrollTrigger: {
               trigger: '.book-btn',
               start: 'top 90%',
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            delay: 0.2,
         });
      }, sectionRef);

      return () => ctx.revert();
   }, []);

   return (
      <section ref={sectionRef} className="pt-18.75 pb-35 max-md:pt-14 max-sm:pt-11 max-xs:pt-7 max-md:pb-25 max-sm:pb-20 max-xs:pb-15">
         <div className="cnt flex flex-col items-center">
            <h2 className="book-title mb-8.5 max-sm:mb-6 max-xs:mb-4 font-light leading-[120%] text-8xl max-w-220 text-center max-md:text-6xl max-sm:text-5xl max-xs:text-4xl">
               Book your style <br />
               <span className="text-[#f07a60]">Transform your look</span>
            </h2>
            <div className="book-btn">
               <Button title="Contact Us" />
            </div>
         </div>
      </section>
   );
};

export default Book;
