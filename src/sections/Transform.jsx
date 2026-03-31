import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { transform1, transform2 } from '@/assets';
import Button from '@/components/Button';

gsap.registerPlugin(ScrollTrigger);

const Transform = () => {
   const sectionRef = useRef(null);

   useEffect(() => {
      const ctx = gsap.context(() => {
         gsap.from('.transform-title', {
            scrollTrigger: {
               trigger: sectionRef.current,
               start: 'top 85%',
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
         });

         gsap.from('.transform-text', {
            scrollTrigger: {
               trigger: '.transform-text-wrapper',
               start: 'top 85%',
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
         });

         gsap.from('.transform-image', {
            scrollTrigger: {
               trigger: '.transform-images',
               start: 'top 85%',
            },
            opacity: 0,
            scale: 0.98,
            duration: 0.8,
            ease: 'power2.out',
            stagger: 0.2,
         });

         gsap.from('.transform-btn', {
            scrollTrigger: {
               trigger: '.transform-btn',
               start: 'top 90%',
            },
            y: 20,
            opacity: 0,
            duration: 0.5,
         });
      }, sectionRef);

      return () => ctx.revert();
   }, []);

   return (
      <section
         ref={sectionRef}
         className="pt-12.5 pb-17.5 max-md:pt-11 max-sm:pt-9 max-xs:pt-7 max-md:pb-14 max-sm:pb-11 max-xs:pb-7"
      >
         <div className="cnt">
            <div className="mb-21.75 max-md:mb-14 max-sm:mb-10 max-xs:mb-5">
               <h2 className="transform-title font-light leading-[110%] text-8xl max-w-217.25 max-md:text-6xl max-sm:text-5xl max-xs:text-4xl">
                  Transforming <br /> Your Look,
                  <span className="text-white"> Elevating Your Style.</span>
               </h2>
            </div>
            <div className="transform-images flex max-lg:grid max-lg:grid-cols-2 max-lg:gap-5 max-md:grid-cols-1">
               <div className="transform-image rounded-lg overflow-hidden max-md:max-w-75 max-md:justify-self-center">
                  <img className="w-full h-auto object-cover" src={transform1} alt="Image" />
               </div>
               <div className="transform-text-wrapper flex-1 lg:ml-22.5 pr-5 max-lg:pb-5 max-md:pb-0">
                  <div className="transform-text font-medium leading-[167%] text-secondary mb-7.25 max-xs:mb-4 md:max-w-78">
                     <p>
                        But I must explain to you how all this mistaken idea of denouncing pleasure
                        and praising pain was born and I will give you a complete account of the
                        system, and expou.
                     </p>
                  </div>
                  <div className="transform-text font-medium leading-[167%] text-secondary mb-7.25 max-xs:mb-4 md:max-w-78">
                     <p>Expound the actual teachings of the great explorer.</p>
                  </div>
                  <div className="transform-btn">
                     <Button title="Contact Us" />
                  </div>
               </div>
               <div className="transform-image max-md:max-w-75  max-md:justify-self-center max-lg:col-start-2 max-md:col-start-1 rounded-lg overflow-hidden -translate-y-33.75 max-lg:-translate-y-10 max-md:translate-0">
                  <img className="w-full h-auto object-cover" src={transform2} alt="Image" />
               </div>
            </div>
         </div>
      </section>
   );
};

export default Transform;
