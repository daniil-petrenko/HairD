import React from 'react';

const Service = ({ title, image }) => {
   return (
      <a href='#' className='relative block h-90 group '>
         <div className='h-full overflow-hidden'>
            <img className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-500' src={image} alt="Image" />
         </div>
         <div className="flex flex-col gap-3.5 absolute left-[7%] bottom-[5%] z-3">
            <svg
               width="21"
               height="14"
               viewBox="0 0 21 14"
               fill="none"
               xmlns="http://www.w3.org/2000/svg"
            >
               <path
                  d="M0.27047 13.0558L19.0205 2.77353M19.0205 2.77353C16.6057 3.04772 11.35 2.93804 9.64547 0.305786M19.0205 2.77353C17.6 5.10417 15.0148 10.3413 16.0375 12.6445"
                  stroke="white"
                  strokeWidth="1.125"
               />
            </svg>
            <h3 className="font-light text-[27px] leading-[136%] text-white">{title}</h3>
         </div>
         <div className='absolute z-4 right-[13%] top-[29.7%] font-secondary text-[14px] leading-[119%] capitalize text-center text-white flex justify-center items-center rounded-full w-23.25 h-23.25 bg-[#f07a60] opacity-0 group-hover:opacity-100 transition-opacity duration-500'>
            View <br /> details
         </div>
         <div className='w-full h-[45%] z-2 absolute bottom-0 left-0 bg-[linear-gradient(180deg,rgba(39,36,34,0)_0%,rgba(39,36,34,0.6)_100%)]'>

         </div>
      </a>
   );
};

export default Service;
