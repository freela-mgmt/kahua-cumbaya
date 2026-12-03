"use client";
import { useEffect, useRef, useState } from 'react';
interface CoffeeHeroProps { basePath:string; videoSrc:string; posterSrc:string; label:string; sourceUrl:string; pauseLabel:string; playLabel:string }
export function CoffeeHero({basePath,videoSrc,posterSrc,label,sourceUrl,pauseLabel,playLabel}:CoffeeHeroProps) {
  const panel=useRef<HTMLElement>(null);
  const video=useRef<HTMLVideoElement>(null);
  const [allowed,setAllowed]=useState(false);
  const [visible,setVisible]=useState(false);
  const [paused,setPaused]=useState(false);
  const [playing,setPlaying]=useState(false);
  const [hasFrame,setHasFrame]=useState(false);
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    const preference=matchMedia('(min-width:768px) and (prefers-reduced-motion:no-preference)');
    const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
    const update=()=>setAllowed(preference.matches&&!connection?.saveData);
    update();preference.addEventListener('change',update);
    const observer=new IntersectionObserver(entries=>setVisible(entries[0].isIntersecting),{threshold:.05});
    if(panel.current)observer.observe(panel.current);
    return()=>{preference.removeEventListener('change',update);observer.disconnect();};
  },[]);
  useEffect(()=>{
    const element=video.current;if(!element)return;
    if(allowed&&visible&&!paused&&!failed)void element.play().catch(()=>setPlaying(false));
    else element.pause();
  },[allowed,visible,paused,failed]);
  const rendered=allowed&&!failed;
  return <figure ref={panel} data-coffee-video className="absolute inset-0">
    <img src={basePath+posterSrc} alt="" width="1920" height="1080" fetchPriority="high" className="h-full w-full object-cover object-center"/>
    {rendered&&<video ref={video} src={basePath+videoSrc} poster={basePath+posterSrc} muted loop playsInline preload="none" aria-hidden="true" onPlaying={()=>{setHasFrame(true);setPlaying(true);}} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)} className={'absolute inset-0 h-full w-full object-cover transition-opacity duration-240 '+(hasFrame?'opacity-100':'opacity-0')}/>}
    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/55 to-transparent"/>
    <figcaption className="absolute bottom-5 right-5 z-20 flex flex-wrap items-center justify-end gap-3 text-xs text-paper md:bottom-7 md:right-8">
      <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink/70 px-4 py-3 underline underline-offset-4">{label}</a>
      {rendered&&<button type="button" onClick={()=>{if(playing)setPaused(true);else {setPaused(false);void video.current?.play().catch(()=>setPlaying(false));}}} className="min-h-12 rounded-full border border-paper/40 bg-ink/70 px-4 py-3" aria-pressed={paused}>{playing?pauseLabel:playLabel}</button>}
    </figcaption>
  </figure>;
}
