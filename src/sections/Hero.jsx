import { hero, heroBg } from "@/assets"
import Button from "@/components/Button"

import gsap from "gsap";
import { useRef, useEffect } from "react";

const Hero = () => {
   const containerRef = useRef(null);

   useEffect(() => {
      const ctx = gsap.context(() => {
         gsap.from(".hero-item", {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.2,
         });
      }, containerRef);

      return () => ctx.revert();
   }, []);

   return (
      <section ref={containerRef} className="pt-20 max-sm:pt-25 max-md:pt-35 pb-7.5 relative">
         <img src={heroBg} alt="Image" className="absolute top-0 left-0 w-full h-full object-cover -z-1" />
         <div className="cnt flex items-center max-md:flex-col">
            <div className="md:flex-[0_0_35%] max-md:w-full">
               <span className="hero-item font-light inline-block italic text-[42px] max-md:text-3xl max-xs:text-2xl leading-[100%] mb-4">Pankaj designre</span>
               <h1 className="hero-item font-light text-[91px] max-md:text-6xl max-xs:text-5xl max-md:mb-4 leading-[100%] text-white mb-5.5">Hairdresser of the year</h1>
               <div className="hero-item font-secondary font-medium leading-[167%] text-secondary mb-7.75 max-xs:mb-4">
                  <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.</p>
               </div>
               <div className="hero-item">
                  <Button title="Book Now" />
               </div>
            </div>
            <div className="flex-1">
               <div>
                  <img className='w-full h-auto object-cover' src={hero} alt="Image" />
               </div>
            </div>
         </div>
      </section>
   )
}

export default Hero