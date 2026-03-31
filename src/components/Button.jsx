const Button = ({title}) => {
   return (
      <>
         <a href="tel:+31123456789" className="font-secondary font-bold text-[14px] leading-[84%] tracking-[0.09em] uppercase text-center text-[#272422] rounded-[75px] bg-[#e8bf96] hover:bg-[#ba9875] transition-colors py-5 px-11 max-sm:px-7 max-xs:px-5 max-xs:py-4">{title}</a>
      </>
   )
};

export default Button;
