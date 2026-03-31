import { useEffect, useState } from "react";
import Button from "./Button";



const Header = () => {
   const [hasScrolled, setHasScrolled] = useState(false);

   useEffect(() => {
      const handleScroll = () => {
         setHasScrolled(window.scrollY > 32);
      }

      window.addEventListener("scroll", handleScroll);

      return () => {
         window.removeEventListener("scroll", handleScroll);
      }

   }, []);


   return (
      <header className={`fixed top-0 left-0 w-full z-500 py-10 max-sm:py-7 transition-all duration-500 max-xs:py-5 ${hasScrolled && "bg-[rgba(0,0,0,0.7)] sm:py-7!"}`}>
         <div className="cnt flex items-center justify-between">
            <a href="#" className="text-4xl font-semibold leading-[103%] uppercase text-center text-white max-sm:text-2xl">HairD</a>
            <div>
               <Button title="Contact Us" />
            </div>
         </div>
      </header>
   );
};

export default Header;
