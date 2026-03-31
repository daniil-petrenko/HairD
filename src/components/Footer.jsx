import { facebook } from "@/assets";
import Flash from "./Flash";

const Footer = () => {
   return (
      <footer>
         <Flash />
         <div className="cnt pt-40 max-xs:pt-25 max-sm:pt-30">
            <div className="flex justify-between items-center max-sm:flex-col gap-8.5 max-sm:gap-14 w-full pb-10">
               <div>
                  <h3 className="font-secondary font-medium leading-[121%] capitalize text-white mb-9.25">Connect</h3>
                  <ul className="flex flex-col gap-4">
                     <li className="flex items-center gap-2.5 cursor-pointer group">
                        <span className="flex justify-center items-center font-secondary text-[17px] leading-[100%] text-center text-[#272422] w-8 h-8 bg-main rounded-sm">
                           <img src={facebook} alt="Logo" />
                        </span>
                        <span className="font-light text-3xl leading-[125%] text-white group-hover:text-main transition-colors">Facebook</span>
                     </li>
                     <li className="flex items-center gap-2.5 cursor-pointer group">
                        <span className="flex justify-center items-center text-[17px] leading-[100%] text-center text-[#272422] w-8 h-8 bg-main rounded-sm">
                           <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <g clipPath="url(#clip0_4001_157)">
                                 <path d="M14.5244 18.9706H4.44623C1.99458 18.9706 0 16.976 0 14.5244V4.44623C0 1.99458 1.99458 0 4.44623 0H14.5244C16.976 0 18.9706 1.99458 18.9706 4.44623V14.5244C18.9706 16.976 16.976 18.9706 14.5244 18.9706ZM4.44623 1.48208C2.8118 1.48208 1.48208 2.8118 1.48208 4.44623V14.5244C1.48208 16.1588 2.8118 17.4885 4.44623 17.4885H14.5244C16.1588 17.4885 17.4885 16.1588 17.4885 14.5244V4.44623C17.4885 2.8118 16.1588 1.48208 14.5244 1.48208H4.44623ZM14.7096 3.33467C14.198 3.33467 13.7833 3.7494 13.7833 4.26097C13.7833 4.77255 14.198 5.18727 14.7096 5.18727C15.2212 5.18727 15.6359 4.77255 15.6359 4.26097C15.6359 3.7494 15.2212 3.33467 14.7096 3.33467ZM9.48529 14.302C6.8293 14.302 4.66854 12.1413 4.66854 9.48529C4.93309 3.09521 14.0385 3.09706 14.302 9.48533C14.302 12.1413 12.1413 14.302 9.48529 14.302ZM9.48529 6.15062C7.64656 6.15062 6.15062 7.64656 6.15062 9.48529C6.33381 13.9092 12.6375 13.9079 12.82 9.48526C12.82 7.64655 11.324 6.15062 9.48529 6.15062Z" fill="#272422" />
                              </g>
                              <defs>
                                 <clipPath id="clip0_4001_157">
                                    <rect width="18.9706" height="18.9706" fill="white" />
                                 </clipPath>
                              </defs>
                           </svg>
                        </span>
                        <span className="font-light text-3xl leading-[125%] text-white group-hover:text-main transition-colors">Instagram</span>
                     </li>
                     <li className="flex items-center gap-2.5 cursor-pointer group">
                        <span className="flex justify-center items-center text-[17px] leading-[100%] text-center text-[#272422] w-8 h-8 bg-main rounded-sm">
                           <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M3.59933 16.125H0.251953V5.33893H3.59933V16.125ZM1.90765 3.89597C0.863839 3.89597 0 2.99413 0 1.91191C0 0.865772 0.863839 0 1.90765 0C2.98744 0 3.85128 0.865772 3.85128 1.91191C3.85128 2.99413 2.98744 3.89597 1.90765 3.89597ZM12.7776 16.125V10.8943C12.7776 9.63171 12.7416 8.04446 11.014 8.04446C9.28627 8.04446 9.03432 9.37919 9.03432 10.7861V16.125H5.68694V5.33893H8.89035V6.81795H8.92634C9.39425 5.98826 10.4741 5.08641 12.0938 5.08641C15.4771 5.08641 16.125 7.32299 16.125 10.2089V16.125H12.7776Z" fill="#272422" />
                           </svg>
                        </span>
                        <span className="font-light text-3xl leading-[125%] text-white group-hover:text-main transition-colors">LinkedIn</span>
                     </li>
                  </ul>
               </div>
               <a href="#" className="text-4xl font-semibold leading-[103%] uppercase text-center text-white">HairD</a>
            </div>
            <div className="grid grid-cols-[350px_1fr_350px] max-lg:grid-cols-1 max-lg:gap-5 py-6.5 border-t border-[#787878]">
               <div className="font-secondary font-medium leading-[135%] capitalize text-white max-lg:text-center">HairDresser. <span className="text-[#b9b9b9]">All Rights Reserved © 2024</span></div>
               <a href="tel:+12223301000" className="flex justify-center font-secondary font-medium leading-[135%] capitalize text-white">Call us:  <span className="text-[#b9b9b9] pl-1"> +1222.330.1000</span></a>
               <a href="#" className="font-secondary text-right max-lg:text-center font-medium leading-[135%] capitalize text-white">Privacy & Cookies Policy</a>
            </div>
         </div>
      </footer>
   )
};

export default Footer;
