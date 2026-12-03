"use client";
import dynamic from 'next/dynamic';
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
const Scene = dynamic(() => import('../lib/client/hero-scene').then(module => module.HeroScene), { ssr:false });
class SceneBoundary extends Component<{children:ReactNode;onFailure:()=>void},{failed:boolean}> {
  state={failed:false};
  static getDerivedStateFromError(){return {failed:true};}
  componentDidCatch(){this.props.onFailure();}
  render(){return this.state.failed?null:this.props.children;}
}
export function CoffeeHero({basePath,label,hint}:{basePath:string;label:string;hint:string}) {
  const panel=useRef<HTMLElement>(null);
  const [enabled,setEnabled]=useState(false);
  const [visible,setVisible]=useState(true);
  const [ready,setReady]=useState(false);
  const [failed,setFailed]=useState(false);
  const show=useCallback(()=>setReady(true),[]);
  const fail=useCallback(()=>{setFailed(true);setReady(false);},[]);
  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const connection=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection;
    const update=()=>{setEnabled(!media.matches&&!connection?.saveData);setReady(false);};
    const timer=window.setTimeout(update,1000);
    media.addEventListener('change',update);
    const observer=new IntersectionObserver(entries=>{setVisible(entries[0].isIntersecting);if(!entries[0].isIntersecting)setReady(false);},{rootMargin:'120px'});
    if(panel.current)observer.observe(panel.current);
    return()=>{clearTimeout(timer);media.removeEventListener('change',update);observer.disconnect();};
  },[]);
  const rendered=enabled&&visible&&!failed;
  return <figure ref={panel} data-coffee-scene data-scene-ready={ready&&rendered} className="relative isolate aspect-square overflow-hidden rounded-photo bg-panel md:aspect-portrait">
    <div aria-hidden="true" className="absolute inset-10 rounded-full border border-gold/30"/>
    <div aria-hidden="true" className="absolute inset-16 rounded-full bg-gold/20"/>
    <img src={basePath+'/media/coffee-scene.svg'} alt="" width="800" height="1000" fetchPriority="high" className={'absolute inset-0 h-full w-full object-contain transition-opacity duration-240 '+(ready&&rendered?'opacity-0':'opacity-100')}/>
    {rendered&&<div aria-hidden="true" className={'absolute inset-0 transition-opacity duration-240 '+(ready?'opacity-100':'opacity-0')}><SceneBoundary onFailure={fail}><Scene onReady={show} onFailure={fail}/></SceneBoundary></div>}
    <figcaption className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-xs text-ink"><span className="max-w-40 uppercase tracking-widest">{label}</span><span className="max-w-40 text-right text-lightMuted">{hint}</span></figcaption>
  </figure>;
}
