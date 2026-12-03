"use client";
import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Vector2, type Group } from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import tokens from '../../../../../../design-assets/tokens.json';

interface SceneProps { onReady: () => void; onFailure: () => void }
const colors = tokens.scene.colors;

function Coffee({ onReady, onFailure }: SceneProps) {
  const group = useRef<Group>(null);
  const invalidate = useThree(state => state.invalidate);
  const renderer = useThree(state => state.gl);
  const profile = useMemo(() => [[0,-.58],[.52,-.58],[.61,-.51],[.72,-.24],[.83,.29],[.87,.5],[.86,.56],[.81,.56],[.79,.49],[.74,.16],[.64,-.31],[.53,-.46],[0,-.46]].map(([x,y]) => new Vector2(x,y)), []);
  const plate = useMemo(() => [[0,-.72],[.65,-.72],[1.07,-.69],[1.48,-.58],[1.5,-.54],[1.45,-.51],[1.04,-.61],[.7,-.64],[0,-.64]].map(([x,y]) => new Vector2(x,y)), []);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const object = group.current;
    if (!object) return;
    const container = renderer.domElement.closest('[data-coffee-scene]') as HTMLElement;
    const trigger = container.closest('[data-hero]');
    const context = gsap.context(() => {
      gsap.fromTo(object.rotation, { y: -.5, z: -.09 }, { y: .35, z: .07, ease: 'none', onUpdate: invalidate, scrollTrigger: { trigger, start: 'top top', end: 'bottom top', scrub: .45 } });
    }, container);
    const moveX = gsap.quickTo(object.rotation, 'x', { duration: .24, ease: 'power3.out', onUpdate: invalidate });
    const move = (event: PointerEvent) => {
      if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
      const bounds = container.getBoundingClientRect();
      moveX(.12 + ((event.clientY-bounds.top)/bounds.height-.5)*.14);
    };
    const leave = () => moveX(.12);
    container.addEventListener('pointermove', move);
    container.addEventListener('pointerleave', leave);
    invalidate();
    renderer.domElement.addEventListener('webglcontextlost',onFailure);
    const frame = requestAnimationFrame(onReady);
    return () => { cancelAnimationFrame(frame); renderer.domElement.removeEventListener('webglcontextlost',onFailure); context.revert(); moveX.tween.kill(); container.removeEventListener('pointermove',move); container.removeEventListener('pointerleave',leave); };
  }, [invalidate, onReady, onFailure, renderer]);
  return <group ref={group} rotation={[.12,-.5,-.09]} position={[0,.1,0]}>
    <mesh><latheGeometry args={[profile,64]}/><meshPhysicalMaterial color={colors.ceramic} roughness={.25} clearcoat={.7} clearcoatRoughness={.25}/></mesh>
    <mesh position={[0,.445,0]}><cylinderGeometry args={[.79,.79,.018,64]}/><meshStandardMaterial color={colors.coffee} roughness={.24} metalness={.12}/></mesh>
    <mesh position={[0,.457,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.768,.014,8,64]}/><meshStandardMaterial color={colors.crema} roughness={.5}/></mesh>
    <mesh position={[.99,-.02,0]} scale={[.83,1,1]}><torusGeometry args={[.4,.105,16,48]}/><meshPhysicalMaterial color={colors.ceramic} roughness={.25} clearcoat={.7}/></mesh>
    <mesh><latheGeometry args={[plate,64]}/><meshPhysicalMaterial color={colors.ceramic} roughness={.34} clearcoat={.5}/></mesh>
    <mesh position={[0,.555,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.837,.012,8,64]}/><meshStandardMaterial color={colors.rim} roughness={.4} metalness={.65}/></mesh>
    {[[-.85,-.57,.83],[-1.05,-.56,.59],[-.72,-.58,1.02]].map((position,index) => <group key={index} position={position as [number,number,number]} rotation={[0,index*.8,.1]}>
      <mesh scale={[.11,.065,.18]}><sphereGeometry args={[1,16,12]}/><meshStandardMaterial color={colors.bean} roughness={.65}/></mesh>
      <mesh position={[0,.055,0]} scale={[.012,.01,.14]}><sphereGeometry args={[1,8,8]}/><meshStandardMaterial color={colors.coffee}/></mesh>
    </group>)}
  </group>;
}
export function R3fHeroAdapter({ onReady, onFailure }: SceneProps) {
  return <Canvas frameloop="demand" dpr={[1,1.5]} camera={{ position:[0,2.6,5.9], fov:37 }} gl={{ alpha:true, antialias:true, powerPreference:'low-power' }} onCreated={({ camera }) => { camera.lookAt(0,0,0); }}>
    <ambientLight intensity={1.4}/><hemisphereLight args={[colors.light,colors.ground,1.5]}/>
    <directionalLight position={[3,5,4]} intensity={3.5} color={colors.light}/>
    <directionalLight position={[-4,2,-1]} intensity={1.8} color={colors.fill}/>
    <Coffee onReady={onReady} onFailure={onFailure}/>
  </Canvas>;
}
