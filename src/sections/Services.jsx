import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { service1, service2, service3, service4 } from '@/assets';
import Service from '@/components/Service';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
   const sectionRef = useRef(null);

   useEffect(() => {
      const ctx = gsap.context(() => {

         gsap.from(".services-title", {
            scrollTrigger: {
               trigger: ".services-title",
               start: "top 80%",
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
         });

         gsap.from(".service-card", {
            scrollTrigger: {
               trigger: ".services-grid",
               start: "top 80%",
            },
            y: 60,
            opacity: 0,
            duration: 2,
            ease: "power3.out",
            stagger: 0.2,
         });

      }, sectionRef);

      return () => ctx.revert();
   }, []);

   return (
      <section ref={sectionRef} className='pt-40 pb-18.75 max-md:pb-15 max-sm:pb-12 max-sm:pt-30 max-xs:pt-25 max-xs:pb-7'>
         <div className="cnt">
            <div className='flex justify-center mb-10.5 max-xs:mb-4 max-sm:mb-7'>
               <h2 className='services-title text-5xl max-sm:text-4xl max-xs:text-4xl font-light leading-[111%] text-center text-main'>Services we offer</h2>
            </div>
            <div className='services-grid grid grid-cols-4 gap-9.5 max-lg:grid-cols-3 max-md:gap-5 max-sm:grid-cols-2 max-sm:gap-3 max-xs:grid-cols-1'>
               <div className="service-card">
                  <Service title="Polished Hair" image={service1} />
               </div>

               <div className="service-card">
                  <Service title="Glam Locks" image={service2} />
               </div>

               <div className="service-card">
                  <Service title="Velvet Strands" image={service3} />
               </div>

               <div className="service-card">
                  <Service title="Locks of Love" image={service4} />
               </div>
            </div>
         </div>
      </section>
   );
};

export default Services;
