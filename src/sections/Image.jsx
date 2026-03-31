import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { image1 } from "@/assets";

gsap.registerPlugin(ScrollTrigger);

const Image = () => {
   const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".image-main", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
        scale: 1.15,
        opacity: 0,
        duration: 1.4,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

   return (
     <section ref={sectionRef} className="pt-13.75 pb-12.5 max-md:pt-11 max-sm:pt-9 max-xs:pt-7 max-md:pb-11 max-sm:pb-9 max-xs:pb-7">
         <div className="cnt">
            <img className="image-main w-full h-auto object-cover" src={image1} alt="Image" />
         </div>
     </section>
   );
};

export default Image;
