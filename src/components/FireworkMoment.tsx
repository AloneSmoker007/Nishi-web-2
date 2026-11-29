import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
const PARTICLES = Array.from({ length: 18 }, (_, index) => ({ id:index, x:Math.cos((index/18)*Math.PI*2)*(55+(index%3)*18), y:Math.sin((index/18)*Math.PI*2)*(55+(index%3)*18), delay:index*.012 }));
export function FireworkMoment({ language }: { language:'en'|'bn' }) {
  const [burst,setBurst] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(() => { if(!burst) return; const timer=window.setTimeout(()=>setBurst(false),reduceMotion?50:1500); return ()=>window.clearTimeout(timer); },[burst,reduceMotion]);
  return <div className="firework-control"><div className="firework-origin"><AnimatePresence>{burst&&PARTICLES.map((p)=><motion.span key={p.id} className="firework-particle" initial={{opacity:1,x:0,y:0,scale:.4}} animate={{opacity:0,x:p.x,y:p.y,scale:1.15}} exit={{opacity:0}} transition={{duration:reduceMotion?0:.95,delay:p.delay,ease:'easeOut'}}>{p.id%3===0?'♥':p.id%3===1?'✦':'✧'}</motion.span>)}</AnimatePresence><motion.button type="button" className="hero-heart-button" onClick={()=>setBurst(true)} whileTap={{scale:.92}} aria-label={language==='bn'?'শুভেচ্ছার আতশবাজি দেখাও':'Show a little birthday sparkle'}><Heart size={18} fill="currentColor"/><span>{language==='bn'?'একটি শুভেচ্ছা পাঠাও':'Send a little wish'}</span><Sparkles size={14}/></motion.button></div></div>;
}
