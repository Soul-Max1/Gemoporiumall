import React from 'react';

export default function CompanyNameBranding({ className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center pt-4 md:pt-6 md:mt-2 ${className}`}>
      <span className="font-serif text-[#D4AF37] tracking-[0.15em] font-bold uppercase text-[16px] sm:text-[18px] md:text-[28px] lg:text-[32px] leading-none drop-shadow-sm">
        GEMPORIUM<span className="relative inline-block">
          <img 
            src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/b6143402179d35cfad46893583d1ff1c.png" 
            alt="Royal Crown"
            className="absolute left-1/2 -translate-x-1/2 bottom-[85%] w-[1.3em] h-auto select-none pointer-events-none drop-shadow-sm" 
            aria-hidden="true"
          />
          A
        </span>LL
      </span>
      <div className="flex flex-col items-center w-full mt-1 md:mt-2">
        <span 
          className="text-[#D4AF37] text-[10px] md:text-sm leading-none select-none drop-shadow-sm" 
          aria-hidden="true"
        >
          ♦
        </span>
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent mt-1 md:mt-2"></div>
      </div>
    </div>
  );
}