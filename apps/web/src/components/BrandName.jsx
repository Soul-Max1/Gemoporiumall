import React from 'react';
import { cn } from '@/lib/utils.js';

export default function BrandName({ className }) {
  return (
    <span className={cn("font-serif font-bold text-[#D4AF37] uppercase tracking-widest inline-block leading-none pt-4", className)}>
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
  );
}