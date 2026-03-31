import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { gallery1, gallery2, gallery3, gallery4, gallery5, gallery6, gallery7, gallery8, gallery9, gallery10 } from "@/assets";
import GalleryItem from "@/components/GalleryItem";
import Button from "@/components/Button";

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
   const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".gallery-subtitle", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".gallery-title", {
        scrollTrigger: {
          trigger: ".gallery-title",
          start: "top 80%",
        },
        y: 60,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        stagger: 0.08,
      });

      gsap.from(".gallery-desc", {
        scrollTrigger: {
          trigger: ".gallery-desc",
          start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
      });

      gsap.from(".gallery-item", {
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 85%",
        },
        y: 80,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        ease: "power3.out",
        stagger: {
          amount: 0.8,
          from: "start",
        },
      });

      gsap.from(".gallery-btn", {
        scrollTrigger: {
          trigger: ".gallery-btn",
          start: "top 90%",
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

   return (
      <section ref={sectionRef} className="pt-20 pb-13.75 max-md:pt-15 max-sm:pt-12 max-xs:pt-7 max-md:pb-11 max-sm:pb-9 max-xs:pb-7">
         <div className="cnt max-w-242">
            <div className='flex max-sm:flex-col max-sm:gap-5 gap-12 mb-12 max-sm:mb-10 max-xs:mb-7'>
               <div className='gallery-subtitle font-secondary font-medium leading-[167%] uppercase text-secondary mt-4.25'>Portfolio</div>
               <div>
                  <h2 className='gallery-title font-light leading-[86%] text-8xl max-w-132.5 max-md:text-6xl max-sm:text-5xl max-xs:text-4xl mb-4.5'>
                     <span className="text-white">Transformation </span>
                     Gallery
                  </h2>
                  <div className="gallery-desc font-secondary font-medium leading-[167%] text-secondary">Explore stunning before and after hair transformations.</div>
               </div>
            </div>
            <div className="gallery-grid grid grid-cols-4 grid-rows-4 gap-5 max-sm:gap-3 max-xs:gap-2 max-sm2:grid-cols-2 mb-8.75 max-xs:mb-5">
               <div className="gallery-item overflow-hidden">
                  <GalleryItem image={gallery1} />
               </div>

               <div className="gallery-item overflow-hidden">
                  <GalleryItem image={gallery2} />
               </div>

               <div className="gallery-item col-span-2 row-span-2 overflow-hidden">
                  <GalleryItem image={gallery3} />
               </div>

               <div className="gallery-item overflow-hidden">
                  <GalleryItem image={gallery4} />
               </div>

               <div className="gallery-item overflow-hidden">
                  <GalleryItem image={gallery5} />
               </div>

               <div className="gallery-item col-span-2 row-span-2 overflow-hidden">
                  <GalleryItem image={gallery6} />
               </div>

               <div className="gallery-item overflow-hidden">
                  <GalleryItem image={gallery7} />
               </div>

               <div className="gallery-item overflow-hidden">
                  <GalleryItem image={gallery8} />
               </div>

               <div className="gallery-item overflow-hidden">
                  <GalleryItem image={gallery9} />
               </div>

               <div className="gallery-item overflow-hidden">
                  <GalleryItem image={gallery10} />
               </div>
            </div>
            <div className="gallery-btn flex justify-center w-full">
               <Button title="View All" />
            </div>
         </div>
      </section>
   );
};

export default Gallery;
