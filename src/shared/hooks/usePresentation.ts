import { motionMs, isArchitectureMorph, ARCHITECTURE_MORPH_MS } from './motionTiming';
import {useEffect,useRef,useState} from 'react';
import {presentationSlides as slides, closingPosition} from '../../deck';
import {PRE_AUTO_START_MS, PRE_FINISH_LOGICAL_MS, type PreprocessingPhase} from '../../slides/08-preprocessing/preprocessingTiming';
export function usePresentation(leaveOpening:()=>void, fullscreen:()=>void, allowOpeningAdvance:(target:number)=>boolean, allowNavigation:()=>boolean=()=>true, toggleDisplayMode:()=>void=()=>{}){
 const [index,setIndex]=useState(0),[transitioning,setTransitioning]=useState(false);
 const [architectureMorph,setArchitectureMorph]=useState(false);
 const timeout=useRef<number|undefined>(undefined);
 const [preprocessingPhase,setPreprocessingPhase]=useState<PreprocessingPhase>('complete');
 const prePhase=useRef<PreprocessingPhase>('complete');
 const preTimer=useRef<number|undefined>(undefined);
 const setPrePhase=(phase:PreprocessingPhase)=>{prePhase.current=phase;setPreprocessingPhase(phase);};
 function clearPreTimer(){window.clearTimeout(preTimer.current);preTimer.current=undefined;}
 function startPreprocessing(){
   if(prePhase.current!=='waiting')return;
   clearPreTimer();
   setPrePhase('running');
   preTimer.current=window.setTimeout(()=>setPrePhase('complete'),motionMs(PRE_FINISH_LOGICAL_MS));
 }
 function enterPreprocessing(){
   clearPreTimer();
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){setPrePhase('complete');return;}
   setPrePhase('waiting');
   preTimer.current=window.setTimeout(startPreprocessing,PRE_AUTO_START_MS);
 }
 function navigate(target:number){
   const next=Math.max(0,Math.min(slides.length-1,target));
   if(next===index || !allowNavigation())return;
   if(slides[index].id==='preprocessing' && next===index+1 && !matchMedia('(prefers-reduced-motion: reduce)').matches){
     if(prePhase.current==='waiting'){startPreprocessing();return;}
     if(prePhase.current==='running')return;
   }
   if(index===0 && !allowOpeningAdvance(next))return;
   if(index===0)leaveOpening();
   window.clearTimeout(timeout.current);
   const morph=isArchitectureMorph(slides[index].id,slides[next].id);
   setArchitectureMorph(morph);
   if(slides[index].id==='preprocessing'){clearPreTimer();setPrePhase('complete');}
   if(slides[next].id==='preprocessing')enterPreprocessing();
   setIndex(next);
   const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
   setTransitioning(motion);
   // The 05→06 morph (shared-element expansion) runs longer than a normal cut.
   const wait=morph?ARCHITECTURE_MORPH_MS:slides[next].transition==='morph'?1100:920;
   if(motion)timeout.current=window.setTimeout(()=>setTransitioning(false),motionMs(wait));
 }
 useEffect(()=>()=>{window.clearTimeout(timeout.current);clearPreTimer();},[]);
 useEffect(()=>{
   if(slides[index].id!=='preprocessing')return;
   const media=matchMedia('(prefers-reduced-motion: reduce)');
   const change=()=>{if(media.matches){clearPreTimer();setPrePhase('complete');}};
   media.addEventListener('change',change);
   return ()=>media.removeEventListener('change',change);
 },[index]);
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
 return {index,navigate,architectureMorph,preprocessingPhase,slide:slides[index],motion:transitioning?'transition':index===0?'ambient':'focus'};
}
