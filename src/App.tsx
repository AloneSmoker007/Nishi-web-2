import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, AudioLines, Cake, Check, ChevronDown, Crown, Gift, Heart, Lock, Mail, Menu, Music2, Pause, Play, Sparkles, Star, Volume2, X } from 'lucide-react';
import { OT7_MEMBERS, TRACKS, FAVORITE_BTS_SONGS } from './data/universe';
import Reveal from './components/Reveal';
import Meteors from './components/Meteors';

const PIN = '20062008';
const realms = [
  { title: 'Seven Stars', tag: 'OT7 constellation', image: '/assets/ai/realm-ot7-alt.jpg', href: '#ot7', copy: 'Seven lights. One family. Always together.' },
  { title: 'Violet Sanctuary', tag: 'Taehyung’s corner', image: '/assets/ai/v-violet-corner.jpg', href: '#violet', copy: 'A little corner for the artist she adores.' },
  { title: 'Memory Lane', tag: 'Little keepsakes', image: '/assets/ai/realm-memory.jpg', href: '#memories', copy: 'Moments worth keeping close.' },
  { title: 'Music Galaxy', tag: 'Press play', image: '/assets/ai/realm-music.jpg', href: '#music', copy: 'Let the songs tell their stories.' },
  { title: 'Wish Garden', tag: 'Make a wish', image: '/assets/ai/realm-wishes.jpg', href: '#wishes', copy: 'A sky full of tiny possibilities.' },
  { title: 'Star Quest', tag: 'A tiny adventure', image: '/assets/ai/realm-quest.jpg', href: '#quest', copy: 'Find all seven stars hidden here.' },
];

function Shell({ children }: { children: ReactNode }) {
  return <div className="min-h-screen overflow-hidden bg-[#090612] text-[#f9efff]">{children}</div>;
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.34em] text-[#d9a9f5]"><span className="h-px w-7 bg-[#c77ee8]" />{children}</p>;
}
function SectionTitle({ kicker, title, copy }: { kicker: string; title: string; copy: string }) {
  return <div className="mx-auto mb-12 max-w-2xl text-center"><Eyebrow>{kicker}</Eyebrow><h2 className="display-font text-4xl leading-tight sm:text-6xl">{title}</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#c8b9d2]">{copy}</p></div>;
}
function Intro({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'letter'>('sealed');
  const open = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    window.setTimeout(() => setStage('letter'), 650);
  };
  return <motion.section role="dialog" aria-modal="true" aria-label="A surprise for Nishi" className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-[#10091d] px-4 py-7" initial={{opacity:1}} exit={{opacity:0,transition:{duration:.5}}}>
    <div className="pointer-events-none absolute inset-0" style={{background:'radial-gradient(circle at 15% 20%,#51247a 0,transparent 30%),radial-gradient(circle at 85% 80%,#25143d 0,transparent 32%),linear-gradient(145deg,#fff5f7,#211432 55%,#160f25)'}}/>
    <motion.span className="absolute left-[9%] top-[12%] text-3xl" animate={{y:[0,-12,0],rotate:[-8,8,-8]}} transition={{duration:4,repeat:Infinity}}>♡</motion.span>
    <motion.span className="absolute right-[10%] top-[20%] text-2xl" animate={{y:[0,10,0],rotate:[8,-8,8]}} transition={{duration:5,repeat:Infinity}}>✦</motion.span>
    <motion.div initial={{y:35,opacity:0,scale:.92}} animate={{y:0,opacity:1,scale:1}} transition={{type:'spring',stiffness:115,damping:20,delay:.28}} className="relative w-full max-w-[390px]">
      <div className="overflow-hidden rounded-[2rem] border border-white/90 bg-white/75 p-3 shadow-[0_25px_80px_rgba(194,126,160,.25)] backdrop-blur-xl">
        <div className="rounded-[1.55rem] border border-[#f6dce7] bg-gradient-to-b from-[#21132f] to-[#2c1740] px-5 pb-7 pt-6 text-center sm:px-8">
          <p className="text-[10px] font-extrabold uppercase tracking-[.28em] text-[#c18be8]">A little BTS surprise for ARMY</p>
          <h1 className="letter-font mt-2 text-4xl font-medium text-[#ead8ff]">Dear Nishi <span className="text-[#d7a5ff]">♡</span></h1>
          <p className="mt-2 text-xs text-[#bba2d8]">A little world, made with care.</p>
          <div className="relative mx-auto mt-4 flex h-[190px] items-center justify-center overflow-hidden rounded-[1.35rem] bg-gradient-to-br from-[#3a2052] via-[#251437] to-[#1b1230]">
            <motion.div aria-hidden="true" className="absolute left-5 top-5 text-2xl" animate={{rotate:[0,12,0],scale:[1,1.12,1]}} transition={{duration:3,repeat:Infinity}}>♡</motion.div>
            <motion.div aria-hidden="true" className="absolute bottom-5 right-6 text-xl" animate={{y:[0,-8,0]}} transition={{duration:2.8,repeat:Infinity}}>✿</motion.div>
            <motion.img src="/assets/stickers/bubu-dudu-hug.gif" alt="Bubu and Dudu hugging" className="relative z-10 h-[170px] w-[210px] object-contain drop-shadow-[0_12px_18px_rgba(180,120,150,.18)]" animate={{y:[0,-5,0]}} transition={{duration:3.2,repeat:Infinity,ease:'easeInOut'}}/>
          </div>
          <AnimatePresence mode="wait">
            {stage !== 'letter' ? <motion.div key="envelope" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,scale:1.04,y:-10}} className="mt-5">
              <motion.button type="button" onClick={open} disabled={stage==='opening'} whileHover={{scale:1.035,y:-2}} whileTap={{scale:.97}} className="shimmer-btn w-full rounded-2xl border border-[#8c55bd] bg-gradient-to-r from-[#9b59d0] via-[#7540a0] to-[#4d3a86] px-5 py-4 text-sm font-extrabold tracking-wide text-[#ead8ff] shadow-[0_8px_22px_rgba(220,150,180,.25)]">
                {stage==='opening'?'Opening your little letter…':'💌 Tap to open your letter'}
              </motion.button>
            </motion.div> : <motion.div key="welcome" initial={{opacity:0,y:18,scale:.96}} animate={{opacity:1,y:0,scale:1}} className="mt-5 rounded-2xl border border-[#69428b] bg-white/80 p-4">
              <p className="letter-font text-3xl font-medium text-[#e1c5ff]">A little place for you ♡</p>
              <p className="mt-2 text-xs leading-6 text-[#c0addb]">A few of your favourite things are waiting inside. One tiny secret is on the next screen.</p>
              <motion.button type="button" onClick={onDone} whileHover={{scale:1.04}} whileTap={{scale:.97}} className="shimmer-btn mt-4 rounded-full bg-[#8950c8] px-7 py-3 text-xs font-extrabold tracking-wider text-white shadow-lg shadow-pink-200">LET’S GO ✨</motion.button>
            </motion.div>}
          </AnimatePresence>
          <p className="mt-5 text-[10px] font-semibold tracking-[.12em] text-[#c094a8]">With love, Your Bilal 💜</p>
        </div>
      </div>
    </motion.div>
  </motion.section>;
}
function PinGate({ onDone }: { onDone: () => void }) {
  type Mood = 'idle' | 'thinking' | 'sad' | 'crying' | 'happy';
  const [value,setValue]=useState('');
  const [mood,setMood]=useState<Mood>('idle');
  const [wrongCount,setWrongCount]=useState(0);
  const [status,setStatus]=useState('Enter your birthday PIN to unlock your BTS universe 💜');
  const [shaking,setShaking]=useState(false);
  const stickers:Record<Mood,{src:string;alt:string;badge:string}> = {
    idle:{src:'/assets/stickers/bubu-dudu-hug.gif',alt:'Bubu and Dudu hugging',badge:'💗'},
    thinking:{src:'/assets/stickers/bubu-dudu-thinking.gif',alt:'Bubu and Dudu thinking',badge:'💭'},
    sad:{src:'/assets/stickers/dudu-sad.gif',alt:'Dudu looking sad',badge:'🥺'},
    crying:{src:'/assets/stickers/bubu-dudu-cry.gif',alt:'Bubu and Dudu crying',badge:'💧'},
    happy:{src:'/assets/stickers/bubu-dudu-hug.gif',alt:'Bubu and Dudu celebrating',badge:'🎉'}
  };
  const add=(digit:string)=>{
    if(value.length>=8||mood==='happy')return;
    const next=value+digit;setValue(next);setMood('thinking');setStatus('One number at a time… Bubu & Dudu are cheering, ARMY! 💜');
    if(next.length===8){
      if(next===PIN){setMood('happy');setStatus('Yay! Bubu & Dudu unlocked your surprise! 🎉');window.setTimeout(onDone,850);}
      else {const count=wrongCount+1;setWrongCount(count);setMood(count>1?'crying':'sad');setStatus(count>1?'Oh nooo! Bubu & Dudu are crying. Try again!':'Oopsie! Dudu looks a little sad. Try again!');setShaking(true);window.setTimeout(()=>{setShaking(false);setValue('');setMood('idle');},750);}
    }
  };
  const back=()=>{if(!value.length||mood==='happy')return;const next=value.slice(0,-1);setValue(next);setMood(next?'thinking':'idle');};
  const clear=()=>{if(mood==='happy')return;setValue('');setMood('idle');setStatus('No hurry, take your time 🌷');};
  useEffect(()=>{
    const key=(e:KeyboardEvent)=>{if(/^[0-9]$/.test(e.key))add(e.key);else if(e.key==='Backspace')back();else if(e.key==='Escape')clear();};
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
  });
  const sticker=stickers[mood];
  return <motion.section role="dialog" aria-modal="true" aria-label="Nishi's secret PIN lock" initial={{opacity:0}} animate={{opacity:1}} className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-[#10091d] px-4 py-6" style={{backgroundImage:'radial-gradient(circle at 12% 12%,#4b286b,transparent 32%),radial-gradient(circle at 90% 85%,#24163c,transparent 35%)'}}>
    <motion.div animate={shaking?{x:[0,-9,9,-7,7,0]}:{x:0}} transition={{duration:.42}} className="my-auto w-full max-w-[370px] rounded-[2rem] border border-white bg-white/85 p-5 text-center shadow-[0_24px_75px_rgba(190,128,158,.25)] backdrop-blur-xl sm:p-7">
      <div className="relative mx-auto mb-4 flex h-36 w-36 items-center justify-center rounded-[1.7rem] border border-[#69428b] bg-gradient-to-br from-[#ffe9f0] to-[#eaf4ff] p-2 shadow-inner">
        <motion.img key={mood} src={sticker.src} alt={sticker.alt} className="h-full w-full object-contain" initial={{opacity:0,scale:.8}} animate={{opacity:1,scale:1}} transition={{type:'spring',stiffness:180,damping:16}}/>
        <span className="absolute -right-2 -top-2 grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-[#7445a2] text-lg shadow">{sticker.badge}</span>
      </div>
      <p className="text-[10px] font-extrabold uppercase tracking-[.25em] text-[#c18be8]">ARMY ONLY · SECRET ACCESS</p>
      <h2 className="mt-2 font-serif text-3xl font-bold text-[#80516a]">Nishi’s Purple ARMY</h2>
      <p aria-live="polite" className="mt-2 min-h-10 text-xs leading-5 text-[#a17b8f]">{status}</p>
      <div className="my-4 flex justify-center gap-2.5" aria-label="PIN progress">{Array.from({length:8},(_,i)=><motion.span key={i} animate={i<value.length?{scale:[1,1.22,1]}:{scale:1}} className={`h-3 w-3 rounded-full border ${i<value.length?'border-[#b77be8] bg-[#b77be8] shadow-[0_0_10px_#9f6bce]':'border-[#64477f] bg-white'}`}/>)}</div>
      <div className="mx-auto grid max-w-[285px] grid-cols-3 gap-2.5" role="group" aria-label="PIN keypad">
        {['1','2','3','4','5','6','7','8','9'].map(d=><motion.button key={d} type="button" whileTap={{scale:.94}} onClick={()=>add(d)} className="h-12 rounded-2xl border border-[#62427d] bg-white text-base font-bold text-[#e2d0fa] shadow-[0_3px_9px_rgba(190,128,158,.09)] hover:bg-[#2c1740]">{d}</motion.button>)}
        <motion.button type="button" whileTap={{scale:.94}} onClick={clear} className="h-12 rounded-2xl border border-[#62427d] bg-[#28183b] text-[10px] font-extrabold uppercase tracking-wider text-[#c29be8]">Clear</motion.button>
        <motion.button type="button" whileTap={{scale:.94}} onClick={()=>add('0')} className="h-12 rounded-2xl border border-[#62427d] bg-white text-base font-bold text-[#e2d0fa] shadow-[0_3px_9px_rgba(190,128,158,.09)] hover:bg-[#2c1740]">0</motion.button>
        <motion.button type="button" whileTap={{scale:.94}} onClick={back} className="h-12 rounded-2xl border border-[#62427d] bg-[#28183b] text-lg text-[#c29be8]">⌫</motion.button>
      </div>
      <p className="mt-5 text-[11px] font-semibold text-[#b69acb]">With love, Your Bilal 💗</p>
    </motion.div>
  </motion.section>;
}
function App() {
  const [intro, setIntro] = useState(() => sessionStorage.getItem('nishi_v2_intro') !== '1');
  const [locked, setLocked] = useState(() => sessionStorage.getItem('nishi_v2_unlocked') !== '1');
  const [menu, setMenu] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [stars, setStars] = useState<string[]>([]);
  const [letter, setLetter] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const track = TRACKS[trackIndex];
  const links = [{label:'World',href:'#world'},{label:'OT7',href:'#ot7'},{label:'Music',href:'#music'},{label:'Memories',href:'#memories'},{label:'Letter',href:'#letter'}];
  useEffect(()=>{const a=audio.current;if(!a)return;a.src=track.src;a.load();if(playing)a.play().catch(()=>setPlaying(false));},[trackIndex]);
  const togglePlay=()=>{const a=audio.current;if(!a)return;if(playing){a.pause();setPlaying(false)}else a.play().then(()=>setPlaying(true)).catch(()=>setPlaying(false))};
  const collect=(id:string)=>setStars(s=>s.includes(id)?s:[...s,id]);
  const progress=useMemo(()=>Math.round(stars.length/7*100),[stars]);
  return <Shell>
    <audio ref={audio} preload="metadata" onEnded={()=>{setTrackIndex(i=>(i+1)%TRACKS.length)}} />
    <div className="ambient fixed inset-0 pointer-events-none" />
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[.07] bg-[#090612]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#home" className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full border border-fuchsia-200/30 text-fuchsia-100"><Star size={15}/></span><span className="script-font text-2xl">Nishi’s Universe</span></a>
        <nav className="hidden items-center gap-8 md:flex">{links.map(l=><a key={l.href} href={l.href} className="text-[10px] uppercase tracking-[.22em] text-white/65 transition hover:text-fuchsia-200">{l.label}</a>)}</nav>
        <button className="rounded-full border border-white/15 p-2 md:hidden" onClick={()=>setMenu(v=>!v)} aria-label="Toggle menu">{menu?<X size={18}/>:<Menu size={18}/>}</button>
      </div>
      <AnimatePresence>{menu&&<motion.nav initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-white/10 bg-[#100a19] px-6 md:hidden">{links.map(l=><a onClick={()=>setMenu(false)} key={l.href} href={l.href} className="block border-b border-white/5 py-3 text-xs uppercase tracking-widest">{l.label}</a>)}</motion.nav>}</AnimatePresence>
    </header>
    <main>
      <section id="home" className="hero-scene relative flex min-h-[100svh] items-end overflow-hidden px-5 pb-20 pt-32 sm:pb-28">
        <img src="/assets/ai/hero-castle.jpg" alt="A moonlit fantasy castle in a violet sky" className="absolute inset-0 h-full w-full object-cover object-center" fetchPriority="high"/>
        <div className="absolute inset-0 bg-gradient-to-r from-[#080510]/90 via-[#080510]/45 to-transparent"/><div className="absolute inset-0 bg-gradient-to-t from-[#090612] via-transparent to-[#090612]/35"/>
        <div className="relative z-10 mx-auto w-full max-w-7xl"><motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:1}}>
          <Eyebrow>ONE SKY · SEVEN STARS · INFINITE PURPLE</Eyebrow>
          <h1 className="display-font max-w-3xl text-5xl leading-[1.08] sm:text-7xl lg:text-8xl">A universe<br/><span className="script-font animate-gradient inline-block bg-gradient-to-r from-fuchsia-300 via-violet-300 to-indigo-200 bg-clip-text text-transparent">made for you.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/70">Beyond the stars, past the moon, there is a little world that holds all the things you love.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4"><a href="#world" className="rounded-full bg-[#f0c8ff] px-7 py-3.5 text-[10px] font-bold tracking-[.2em] text-[#21102b] transition hover:bg-white">EXPLORE THE WORLD <ArrowDown className="ml-2 inline" size={14}/></a><span className="text-xs text-white/50">A birthday surprise for Nishi 💜</span></div>
        </motion.div><div className="absolute bottom-10 right-8 hidden text-right sm:block"><p className="script-font text-4xl text-white/80">I Purple You</p><p className="mt-1 text-[9px] uppercase tracking-[.3em] text-white/40">Forever and always</p></div></div>
      </section>
      <section id="world" className="relative px-5 py-28"><Reveal><div className="mx-auto max-w-7xl"><SectionTitle kicker="CHOOSE YOUR DESTINATION" title="Little worlds, big feelings" copy="Every doorway leads to a different part of your universe. Take your time — there is magic tucked into every corner."/><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{realms.map((r,i)=><motion.a href={r.href} key={r.title} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}} className="realm-card group relative min-h-[340px] overflow-hidden rounded-[1.6rem] border border-white/10"><img src={r.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#090612] via-[#090612]/15 to-transparent"/><div className="absolute bottom-0 p-6"><p className="text-[9px] uppercase tracking-[.28em] text-fuchsia-200">{r.tag}</p><h3 className="display-font mt-2 text-2xl">{r.title}</h3><p className="mt-2 text-xs text-white/65">{r.copy}</p></div></motion.a>)}</div></div></Reveal></section>
      <section id="ot7" className="border-y border-white/[.06] bg-[#100b19]/70 px-5 py-28"><Reveal><div className="mx-auto max-w-7xl"><SectionTitle kicker="FOREVER SEVEN" title="Seven stars, one family" copy="No star shines above another here. Seven different lights, together in the same sky — OT7, always."/><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{OT7_MEMBERS.map((m,i)=><motion.article key={m.id} whileHover={{y:-5}} className={`member-card rounded-2xl border p-5 ${m.id==='v'?'border-fuchsia-200/30 bg-fuchsia-200/[.08]':'border-white/10 bg-white/[.025]'}`}><div className="mb-7 flex items-center justify-between"><span className="text-[9px] tracking-[.25em] text-white/40">STAR 0{i+1}</span><Star size={17} className="text-fuchsia-200"/></div><p className="display-font text-3xl">{m.stage}</p><p className="mt-1 text-xs text-fuchsia-200">{m.fullName}</p><p className="mt-4 text-[10px] uppercase tracking-[.2em] text-white/40">{m.role}</p><p className="mt-4 min-h-12 text-xs leading-6 text-white/65">{m.note}</p></motion.article>)}</div></div></Reveal></section>
      <section id="violet" className="relative overflow-hidden px-5 py-28"><Reveal><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2"><div className="relative overflow-hidden rounded-[2rem] border border-fuchsia-100/15"><img src="/assets/ai/v-violet-corner.jpg" alt="Violet dream sanctuary" loading="lazy" className="aspect-[4/5] w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#100819]/70 to-transparent"/></div><div><Eyebrow>A SPECIAL VIOLET CORNER</Eyebrow><h2 className="display-font text-5xl leading-tight sm:text-6xl">For the one<br/><span className="script-font text-[#e8b8ff]">who paints in violet.</span></h2><p className="mt-6 text-sm leading-8 text-white/65">A little sanctuary inspired by Kim Taehyung — his art, his colors, his quiet magic. And always, a sky where all seven belong equally.</p><a href="#ot7" className="mt-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[.25em] text-fuchsia-200">Back to all seven <ArrowRight size={15}/></a></div></div></Reveal></section>
      <section id="music" className="bg-[#130d1d] px-5 py-28"><Reveal><div className="mx-auto max-w-5xl"><SectionTitle kicker="THE MUSIC ROOM" title="Press play on a feeling" copy="A small soundtrack for wandering through this world. Choose a track and let it play."/><div className="glass rounded-[2rem] border border-white/10 bg-[#0d0814]/60 p-6 sm:p-10"><div className="flex flex-col items-center gap-8 sm:flex-row"><div className="grid h-40 w-40 shrink-0 place-items-center rounded-full border border-fuchsia-100/20 bg-[radial-gradient(circle,#a855f7aa,#29143b_60%,#110a19)] shadow-[0_0_70px_#a855f733]"><AudioLines size={54} strokeWidth={1}/></div><div className="w-full"><p className="text-[9px] uppercase tracking-[.3em] text-fuchsia-200">NOW IN YOUR GALAXY</p><h3 className="display-font mt-3 text-3xl">{track.title}</h3><p className="mt-2 text-xs text-white/50">{track.subtitle}</p><div className="mt-7 flex items-center gap-4"><button onClick={()=>setTrackIndex(i=>(i-1+TRACKS.length)%TRACKS.length)} aria-label="Previous track"><ArrowLeft size={18}/></button><button onClick={togglePlay} className="grid h-12 w-12 place-items-center rounded-full bg-fuchsia-100 text-[#1b1024]" aria-label={playing?'Pause':'Play'}>{playing?<Pause size={18}/>:<Play size={18} className="ml-1"/>}</button><button onClick={()=>setTrackIndex(i=>(i+1)%TRACKS.length)} aria-label="Next track"><ArrowRight size={18}/></button><span className="ml-auto flex items-center gap-2 text-[10px] text-white/45"><Volume2 size={14}/> Sound on</span></div></div></div><div className="mt-8 grid gap-2 sm:grid-cols-2">{TRACKS.map((t,i)=><button key={t.id} onClick={()=>{setTrackIndex(i);setPlaying(true);setTimeout(()=>audio.current?.play().catch(()=>setPlaying(false)),80)}} className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs ${i===trackIndex?'border-fuchsia-200/40 bg-fuchsia-200/10':'border-white/5 bg-white/[.02]'}`}><span>{t.emoji}　{t.title}</span>{i===trackIndex&&playing?<AudioLines size={14}/>:<Play size={12}/>}</button>)}</div></div><div className="mt-8 flex flex-wrap justify-center gap-3">{FAVORITE_BTS_SONGS.map(s=><span key={s.title} className="rounded-full border border-white/10 px-4 py-2 text-[10px] text-white/55">{s.title}</span>)}</div></div></Reveal></section>
      <section id="memories" className="px-5 py-28"><Reveal><div className="mx-auto max-w-6xl"><SectionTitle kicker="KEEPSAKES" title="A pocketful of memories" copy="Little moments, favorite colors, and things that deserve a place in the scrapbook."/><div className="grid gap-5 md:grid-cols-3"><div className="scrap rotate-[-2deg]"><img src="/assets/ai/realm-memory.jpg" alt="Concert lights" loading="lazy"/><p>Where the lights become stars ✨</p></div><div className="scrap rotate-[2deg] md:translate-y-8"><img src="/assets/ai/realm-ot7-alt.jpg" alt="Seven stars" loading="lazy"/><p>Seven hearts, one purple sky 💜</p></div><div className="scrap rotate-[-1deg]"><img src="/assets/ai/realm-wishes.jpg" alt="Dreamy wish garden" loading="lazy"/><p>Keep making beautiful wishes 🌙</p></div></div></div></Reveal></section>
      <section id="quest" className="border-y border-white/[.06] bg-[#100b19] px-5 py-24"><Reveal><div className="mx-auto max-w-3xl text-center"><Eyebrow>A LITTLE GAME</Eyebrow><h2 className="display-font text-4xl sm:text-6xl">Catch the seven stars</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/55">Tap each glowing star to collect it. Find all seven to reveal a tiny wish.</p><div className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-3">{Array.from({length:7},(_,i)=><button key={i} onClick={()=>collect(String(i))} className={`grid aspect-square place-items-center rounded-2xl border transition ${stars.includes(String(i))?'border-fuchsia-100/50 bg-fuchsia-200/15 text-fuchsia-100':'border-white/10 bg-white/[.03] text-white/50 hover:border-fuchsia-100/40'}`}><Star size={24} fill={stars.includes(String(i))?'currentColor':'none'}/></button>)}</div><div className="mx-auto mt-6 h-1.5 max-w-md overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-200 transition-all" style={{width:progress+'%'}}/></div><p className="mt-3 text-[10px] tracking-widest text-white/45">{stars.length} / 7 STARS FOUND</p>{stars.length===7&&<motion.p initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="mt-8 text-lg text-fuchsia-100">You found every little light. May your wishes find their way home. 💜</motion.p>}</div></Reveal></section>
      <section id="wishes" className="relative overflow-hidden px-5 py-24 text-center"><Meteors count={15} /><Reveal><Sparkles className="mx-auto mb-5 text-fuchsia-200" size={25}/><p className="script-font text-5xl text-fuchsia-100 sm:text-6xl">Make a wish, Nishi</p><p className="mt-4 text-xs text-white/50">May every new chapter bring you a little more wonder.</p></Reveal></section>
      <section id="letter" className="relative px-5 py-28"><Reveal><div className="glass mx-auto max-w-3xl rounded-[2rem] border border-fuchsia-100/15 bg-gradient-to-br from-[#281738]/75 to-[#110b19]/75 p-8 text-center shadow-[0_25px_100px_#0008] sm:p-14"><Mail className="mx-auto mb-6 text-fuchsia-200" size={30}/><Eyebrow>SEALED WITH LOVE</Eyebrow><h2 className="script-font text-6xl">One last little thing</h2><p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/60">Some words are better kept in a letter. Open this when you are ready.</p><button onClick={()=>setLetter(v=>!v)} className="shimmer-btn mt-8 rounded-full border border-fuchsia-100/40 px-7 py-3 text-[10px] font-bold tracking-[.25em] text-fuchsia-100 transition hover:bg-fuchsia-100/10">{letter?'CLOSE LETTER':'OPEN YOUR LETTER'}</button><AnimatePresence>{letter&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><div className="mx-auto mt-8 max-w-xl border-t border-white/10 pt-8 text-left"><p className="script-font text-3xl text-fuchsia-100">Dear Nishi,</p><p className="mt-4 text-sm leading-8 text-white/75">I hope this little world reminds you how special your dreams are. Keep loving what makes you happy, keep shining in your own way, and never stop finding magic in small things. May your days be as colorful as your favorite purple universe.</p><p className="mt-7 script-font text-3xl text-fuchsia-100">With love, Your Bilal 💜</p></div></motion.div>}</AnimatePresence></div></Reveal></section>
      <section className="px-5 pb-14 text-center"><Reveal><div className="mx-auto max-w-7xl border-t border-white/10 pt-8"><p className="script-font text-3xl text-fuchsia-100">I Purple You, Nishi</p><p className="mt-3 text-[9px] uppercase tracking-[.3em] text-white/30">A little universe made with love · OT7 forever</p></div></Reveal></section>
    </main>
    <AnimatePresence>{intro&&<Intro onDone={()=>{sessionStorage.setItem('nishi_v2_intro','1');setIntro(false)}}/>}</AnimatePresence>
    <AnimatePresence>{!intro&&locked&&<PinGate onDone={()=>{sessionStorage.setItem('nishi_v2_unlocked','1');setLocked(false)}}/>}</AnimatePresence>
  </Shell>;
}
export default App;
