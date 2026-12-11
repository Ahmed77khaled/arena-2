import { motionMs, isArchitectureMorph, ARCHITECTURE_MORPH_MS } from './motionTiming';
import {useEffect,useRef,useState} from 'react';
import {presentationSlides as slides, closingPosition} from '../../deck';
export function usePresentation(leaveOpening:()=>void, fullscreen:()=>void, allowOpeningAdvance:(target:number)=>boolean, allowNavigation:()=>boolean=()=>true, toggleDisplayMode:()=>void=()=>{}){
 const [index,setIndex]=useState(0),[transitioning,setTransitioning]=useState(false);
 const [architectureMorph,setArchitectureMorph]=useState(false);
 const timeout=useRef<number|undefined>(undefined);
 function navigate(target:number){
   const next=Math.max(0,Math.min(slides.length-1,target));
   if(next===index || !allowNavigation())return;
   if(index===0 && !allowOpeningAdvance(next))return;
   if(index===0)leaveOpening();
   window.clearTimeout(timeout.current);
   const morph=isArchitectureMorph(slides[index].id,slides[next].id);
   setArchitectureMorph(morph);
   setIndex(next);
   const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
   setTransitioning(motion);
   // The 05→06 morph (shared-element expansion) runs longer than a normal cut.
   const wait=morph?ARCHITECTURE_MORPH_MS:slides[next].transition==='morph'?1100:920;
   if(motion)timeout.current=window.setTimeout(()=>setTransitioning(false),motionMs(wait));
 }
 useEffect(()=>()=>window.clearTimeout(timeout.current),[]);
 useEffect(()=>{
   const key=(event:KeyboardEvent)=>{
    if(event.altKey||event.metaKey||event.ctrlKey||event.isComposing||event.repeat|| (event.target instanceof HTMLElement && (event.target.isContentEditable || event.target.matches('input,textarea,select'))))return;
    switch(event.key.toLowerCase()){
     case ' ':
      // Space on a focused control activates that control (opening playback,
      // deck navigation) instead of also advancing the deck.
      if(event.target instanceof HTMLElement&&event.target.closest('button,a'))return;
      navigate(index+1);break;
     case 'arrowright':navigate(index+1);break;
     case 'arrowleft':navigate(index-1);break;
     case 'home':navigate(0);break;
     case 'end':navigate(closingPosition-1);break; // Keep End on the last numbered academic slide.
     case 'p':toggleDisplayMode();break;
     case 'f':fullscreen();break;
     case 'escape':if(document.fullscreenElement)fullscreen();break;
     default:return;
    }event.preventDefault();
   };window.addEventListener('keydown',key);return ()=>window.removeEventListener('keydown',key);
 });
 return {index,navigate,architectureMorph,slide:slides[index],motion:transitioning?'transition':index===0?'ambient':'focus'};
}
