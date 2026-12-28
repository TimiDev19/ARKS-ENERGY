'use client';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const scenes = [
  {src:'/images/arks-storage-tankers.webp', label:'Storage and supply'},
  {src:'/images/arks-fuel-vehicles.webp', label:'Fuel delivery vehicles'},
  {src:'/images/solar.jpg', label:'Solar power'},
  {src:'/images/arks-tanker-fleet.webp', label:'Tanker fleet'},
];

export function HeroBackdrop() {
  const [index,setIndex] = useState(0);
  const [playing,setPlaying] = useState(true);
  const [visible,setVisible] = useState(true);
  const reduced = useReducedMotion();
  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener('visibilitychange',update);
    return () => document.removeEventListener('visibilitychange',update);
  }, []);
  useEffect(() => {
    if (!playing || reduced || !visible) return;
    const timer = window.setInterval(() => setIndex(i => (i+1)%scenes.length), 8000);
    return () => window.clearInterval(timer);
  }, [playing,reduced,visible]);
  const move = (step:number) => {
    setIndex(i => (i+step+scenes.length)%scenes.length);
    setPlaying(false);
  };
  return <>
    <div className="cinema-backdrop" aria-hidden="true">
      {scenes.map((scene,i) => <div key={scene.src} className={'cinema-scene '+(index===i?'selected':'')}>
        <Image src={scene.src} alt="" fill priority={i===0} sizes="100vw" loading={i===0?undefined:'eager'}/>
      </div>)}
    </div>
    <div className="cinema-controls" aria-label="Hero background slideshow">
      <span className="scene-count">{String(index+1).padStart(2,'0')} <span>/</span> {String(scenes.length).padStart(2,'0')}</span>
      <div className="scene-indicators" aria-hidden="true">{scenes.map((s,i)=><span key={s.src} className={i===index?'current':''}/>)}</div>
      <span className="scene-label" aria-live={playing?'off':'polite'}>{scenes[index].label}</span>
      <button type="button" onClick={()=>move(-1)} aria-label="Previous background"><ChevronLeft size={16}/></button>
      {!reduced && <button type="button" onClick={()=>setPlaying(!playing)} aria-label={playing?'Pause background slideshow':'Play background slideshow'}>{playing?<Pause size={14}/>:<Play size={14}/>}</button>}
      <button type="button" onClick={()=>move(1)} aria-label="Next background"><ChevronRight size={16}/></button>
    </div>
  </>;
}
