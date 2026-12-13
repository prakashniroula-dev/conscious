'use client';
import GrainyRadial from "@/components/GrainyRadial";
import HeroSection from "@/components/HeroSection";
import { useRef } from "react";

// icons from https://phosphoricons.com

export default function Home() {
  const comingSoonRef = useRef<HTMLHeadingElement>(null);
  
  return (
    <div className="flex flex-col flex-1 p-10 2xl:p-20">
      <h1 className="text-4xl font-medium">Conscious.</h1>
      <HeroSection/>
      <div className="hidden xl:flex justify-center items-center gap-4 xl:pt-12 pb-10">
        <button
          className='cursor-pointer stroke-0 fill-zinc-400 hover:fill-zinc-200 p-4 bg-zinc-800 rounded-full hover:bg-zinc-600 inline-flex gap-2 items-center'
          onClick={e => {
            comingSoonRef.current?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <svg className="stroke-inherit fill-inherit" xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="#000000" viewBox="0 0 256 256"><path d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"></path></svg>
        </button>
      </div>
      <GrainyRadial/>
      <div className='flex justify-center mt-32 h-190'>
        <h1 id='coming-soon' ref={comingSoonRef} className='text-9xl pt-60'>Coming Soon.</h1>
      </div>
    </div>
  );
}
