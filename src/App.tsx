import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, AudioLines, Cake, Check, ChevronDown, Crown, Gift, Heart, Lock, Mail, Menu, Music2, Pause, Play, Sparkles, Star, Volume2, X } from 'lucide-react';
import { OT7_MEMBERS, TRACKS, FAVORITE_BTS_SONGS } from './data/universe';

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
  return <motion.div className="fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-[#080510] px-5 py-8" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: .75 } }}>
    <div className="absolute inset-0 intro-stars" />
    <motion.div aria-hidden="true" className="absolute left-[12%] top-[18%] text-fuchsia-200/70" animate={{ y: [0,-13,0], rotate: [0,12,0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><Sparkles size={22}/></motion.div>
    <motion.div aria-hidden="true" className="absolute bottom-[18%] right-[13%] text-purple-200/70" animate={{ y: [0,12,0], rotate: [0,-12,0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><Star size={19}/></motion.div>
    <motion.div initial={{ y: 55, opacity: 0, rotateX: 12, scale: .88 }} animate={{ y: 0, opacity: 1, rotateX: 0, scale: 1 }} transition={{ duration: 1.05, ease: [0.2,0.75,0.25,1] }} className="relative w-full max-w-[430px]" style={{ perspective: 1200 }}>
      <motion.div animate={{ y: [0,-5,0] }} transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }} className="relative overflow-hidden rounded-[2rem] border border-fuchsia-100/30 bg-[#1b1028] p-[7px] shadow-[0_30px_110px_#a855f755]">
        <div className="relative overflow-hidden rounded-[1.65rem] border border-white/15">
          <div className="relative h-44 overflow-hidden sm:h-52">
            <img src="/assets/ai/hero-castle.jpg" alt="" className="h-full w-full object-cover object-center opacity-75" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1b1028] via-[#1b1028]/15 to-[#1b1028]/10" />
            <div className="absolute inset-0 grid place-items-center"><motion.div animate={{ rotate: 360 }} transition={{ duration: 36, repeat: Infinity, ease: 'linear' }} className="grid h-20 w-20 place-items-center rounded-full border border-fuchsia-100/40 bg-[#160d22]/45 text-fuchsia-100 shadow-[0_0_45px_#d88cff66]"><Crown size={31} strokeWidth={1.1}/></motion.div></div>
          </div>
          <div className="relative px-6 pb-8 pt-1 text-center sm:px-10 sm:pb-10">
            <p className="text-[9px] font-semibold uppercase tracking-[.42em] text-fuchsia-200">A SPECIAL INVITATION</p>
            <h1 className="script-font mt-3 text-6xl text-white sm:text-7xl">For Nishi</h1>
            <div className="mx-auto my-4 flex max-w-[180px] items-center gap-3 text-fuchsia-200/70"><span className="h-px flex-1 bg-fuchsia-100/25"/><Star size={11} fill="currentColor"/><span className="h-px flex-1 bg-fuchsia-100/25"/></div>
            <p className="mx-auto max-w-xs text-[13px] leading-7 text-purple-100/70">A little universe filled with your favorite stars, sweetest memories, and a thousand shades of purple.</p>
            <motion.button whileHover={{ scale: 1.045 }} whileTap={{ scale: .97 }} onClick={onDone} className="mt-7 inline-flex items-center gap-3 rounded-full border border-fuchsia-100/50 bg-gradient-to-r from-fuchsia-200 to-violet-200 px-7 py-3.5 text-[10px] font-bold tracking-[.2em] text-[#24112e] shadow-[0_8px_30px_#d879ff33] transition hover:shadow-[0_8px_40px_#d879ff66]">OPEN YOUR GIFT <ArrowRight size={15}/></motion.button>
            <p className="mt-5 text-[10px] tracking-[.12em] text-white/35">Made with love · I Purple You 💜</p>
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-7 w-7 rounded-tl-xl border-l border-t border-fuchsia-100/50"/>
          <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-7 w-7 rounded-tr-xl border-r border-t border-fuchsia-100/50"/>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-7 w-7 rounded-bl-xl border-b border-l border-fuchsia-100/50"/>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-7 w-7 rounded-br-xl border-b border-r border-fuchsia-100/50"/>
        </div>
      </motion.div>
      <p className="mt-5 text-center text-[9px] uppercase tracking-[.35em] text-white/35">A tiny surprise, just for you</p>
    </motion.div>
  </motion.div>;
}
function PinGate({ onDone }: { onDone: () => void }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const add = (n: string) => {
    if (value.length >= 8) return;
    const next = value + n; setValue(next); setError(false);
    if (next.length === 8) { if (next === PIN) window.setTimeout(onDone, 300); else { setError(true); window.setTimeout(() => setValue(''), 600); } }
  };
  return <div className="fixed inset-0 z-[70] grid place-items-center bg-[#090612]/95 px-5 backdrop-blur-xl"><div className="w-full max-w-sm rounded-[2rem] border border-white/10 bg-[#171020] p-7 text-center shadow-2xl">
    <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-300/30 to-violet-500/20 text-fuchsia-100"><Lock size={26}/></div>
    <Eyebrow>THE SECRET KEY</Eyebrow><h2 className="script-font text-5xl">Only for Nishi</h2><p className="mt-3 text-xs text-purple-100/55">A special date opens the door.</p>
    <div className="my-7 flex justify-center gap-2">{Array.from({length:8},(_,i)=><span key={i} className={`h-2.5 w-2.5 rounded-full border ${i<value.length?'border-fuchsia-200 bg-fuchsia-200':'border-white/25'} `} />)}</div>
    <div className="mx-auto grid max-w-[250px] grid-cols-3 gap-2">{['1','2','3','4','5','6','7','8','9','⌫','0','C'].map(k=><button key={k} onClick={()=>k==='C'?setValue(''):k==='⌫'?setValue(v=>v.slice(0,-1)):add(k)} className="h-12 rounded-xl border border-white/10 bg-white/[.04] text-sm transition hover:border-fuchsia-200/40 hover:bg-fuchsia-300/10">{k}</button>)}</div>
    <p className={`mt-5 min-h-5 text-xs ${error?'text-rose-300':'text-purple-100/45'}`}>{error?'Not quite — try that special date again.':'With love, Your Bilal 💜'}</p>
  </div></div>;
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
          <h1 className="display-font max-w-3xl text-5xl leading-[1.08] sm:text-7xl lg:text-8xl">A universe<br/><span className="script-font text-[#e8b8ff]">made for you.</span></h1>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/70">Beyond the stars, past the moon, there is a little world that holds all the things you love.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4"><a href="#world" className="rounded-full bg-[#f0c8ff] px-7 py-3.5 text-[10px] font-bold tracking-[.2em] text-[#21102b] transition hover:bg-white">EXPLORE THE WORLD <ArrowDown className="ml-2 inline" size={14}/></a><span className="text-xs text-white/50">A birthday surprise for Nishi 💜</span></div>
        </motion.div><div className="absolute bottom-10 right-8 hidden text-right sm:block"><p className="script-font text-4xl text-white/80">I Purple You</p><p className="mt-1 text-[9px] uppercase tracking-[.3em] text-white/40">Forever and always</p></div></div>
      </section>
      <section id="world" className="relative px-5 py-28"><div className="mx-auto max-w-7xl"><SectionTitle kicker="CHOOSE YOUR DESTINATION" title="Little worlds, big feelings" copy="Every doorway leads to a different part of your universe. Take your time — there is magic tucked into every corner."/><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{realms.map((r,i)=><motion.a href={r.href} key={r.title} initial={{opacity:0,y:25}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}} className="realm-card group relative min-h-[340px] overflow-hidden rounded-[1.6rem] border border-white/10"><img src={r.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-[#090612] via-[#090612]/15 to-transparent"/><div className="absolute bottom-0 p-6"><p className="text-[9px] uppercase tracking-[.28em] text-fuchsia-200">{r.tag}</p><h3 className="display-font mt-2 text-2xl">{r.title}</h3><p className="mt-2 text-xs text-white/65">{r.copy}</p></div></motion.a>)}</div></div></section>
      <section id="ot7" className="border-y border-white/[.06] bg-[#100b19]/70 px-5 py-28"><div className="mx-auto max-w-7xl"><SectionTitle kicker="FOREVER SEVEN" title="Seven stars, one family" copy="No star shines above another here. Seven different lights, together in the same sky — OT7, always."/><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{OT7_MEMBERS.map((m,i)=><motion.article key={m.id} whileHover={{y:-5}} className={`member-card rounded-2xl border p-5 ${m.id==='v'?'border-fuchsia-200/30 bg-fuchsia-200/[.08]':'border-white/10 bg-white/[.025]'}`}><div className="mb-7 flex items-center justify-between"><span className="text-[9px] tracking-[.25em] text-white/40">STAR 0{i+1}</span><Star size={17} className="text-fuchsia-200"/></div><p className="display-font text-3xl">{m.stage}</p><p className="mt-1 text-xs text-fuchsia-200">{m.fullName}</p><p className="mt-4 text-[10px] uppercase tracking-[.2em] text-white/40">{m.role}</p><p className="mt-4 min-h-12 text-xs leading-6 text-white/65">{m.note}</p></motion.article>)}</div></div></section>
      <section id="violet" className="relative overflow-hidden px-5 py-28"><div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2"><div className="relative overflow-hidden rounded-[2rem] border border-fuchsia-100/15"><img src="/assets/ai/v-violet-corner.jpg" alt="Violet dream sanctuary" loading="lazy" className="aspect-[4/5] w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-t from-[#100819]/70 to-transparent"/></div><div><Eyebrow>A SPECIAL VIOLET CORNER</Eyebrow><h2 className="display-font text-5xl leading-tight sm:text-6xl">For the one<br/><span className="script-font text-[#e8b8ff]">who paints in violet.</span></h2><p className="mt-6 text-sm leading-8 text-white/65">A little sanctuary inspired by Kim Taehyung — his art, his colors, his quiet magic. And always, a sky where all seven belong equally.</p><a href="#ot7" className="mt-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[.25em] text-fuchsia-200">Back to all seven <ArrowRight size={15}/></a></div></div></section>
      <section id="music" className="bg-[#130d1d] px-5 py-28"><div className="mx-auto max-w-5xl"><SectionTitle kicker="THE MUSIC ROOM" title="Press play on a feeling" copy="A small soundtrack for wandering through this world. Choose a track and let it play."/><div className="rounded-[2rem] border border-white/10 bg-[#0d0814] p-6 sm:p-10"><div className="flex flex-col items-center gap-8 sm:flex-row"><div className="grid h-40 w-40 shrink-0 place-items-center rounded-full border border-fuchsia-100/20 bg-[radial-gradient(circle,#a855f7aa,#29143b_60%,#110a19)] shadow-[0_0_70px_#a855f733]"><AudioLines size={54} strokeWidth={1}/></div><div className="w-full"><p className="text-[9px] uppercase tracking-[.3em] text-fuchsia-200">NOW IN YOUR GALAXY</p><h3 className="display-font mt-3 text-3xl">{track.title}</h3><p className="mt-2 text-xs text-white/50">{track.subtitle}</p><div className="mt-7 flex items-center gap-4"><button onClick={()=>setTrackIndex(i=>(i-1+TRACKS.length)%TRACKS.length)} aria-label="Previous track"><ArrowLeft size={18}/></button><button onClick={togglePlay} className="grid h-12 w-12 place-items-center rounded-full bg-fuchsia-100 text-[#1b1024]" aria-label={playing?'Pause':'Play'}>{playing?<Pause size={18}/>:<Play size={18} className="ml-1"/>}</button><button onClick={()=>setTrackIndex(i=>(i+1)%TRACKS.length)} aria-label="Next track"><ArrowRight size={18}/></button><span className="ml-auto flex items-center gap-2 text-[10px] text-white/45"><Volume2 size={14}/> Sound on</span></div></div></div><div className="mt-8 grid gap-2 sm:grid-cols-2">{TRACKS.map((t,i)=><button key={t.id} onClick={()=>{setTrackIndex(i);setPlaying(true);setTimeout(()=>audio.current?.play().catch(()=>setPlaying(false)),80)}} className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-xs ${i===trackIndex?'border-fuchsia-200/40 bg-fuchsia-200/10':'border-white/5 bg-white/[.02]'}`}><span>{t.emoji}　{t.title}</span>{i===trackIndex&&playing?<AudioLines size={14}/>:<Play size={12}/>}</button>)}</div></div><div className="mt-8 flex flex-wrap justify-center gap-3">{FAVORITE_BTS_SONGS.map(s=><span key={s.title} className="rounded-full border border-white/10 px-4 py-2 text-[10px] text-white/55">{s.title}</span>)}</div></div></section>
      <section id="memories" className="px-5 py-28"><div className="mx-auto max-w-6xl"><SectionTitle kicker="KEEPSAKES" title="A pocketful of memories" copy="Little moments, favorite colors, and things that deserve a place in the scrapbook."/><div className="grid gap-5 md:grid-cols-3"><div className="scrap rotate-[-2deg]"><img src="/assets/ai/realm-memory.jpg" alt="Concert lights" loading="lazy"/><p>Where the lights become stars ✨</p></div><div className="scrap rotate-[2deg] md:translate-y-8"><img src="/assets/ai/realm-ot7-alt.jpg" alt="Seven stars" loading="lazy"/><p>Seven hearts, one purple sky 💜</p></div><div className="scrap rotate-[-1deg]"><img src="/assets/ai/realm-wishes.jpg" alt="Dreamy wish garden" loading="lazy"/><p>Keep making beautiful wishes 🌙</p></div></div></div></section>
      <section id="quest" className="border-y border-white/[.06] bg-[#100b19] px-5 py-24"><div className="mx-auto max-w-3xl text-center"><Eyebrow>A LITTLE GAME</Eyebrow><h2 className="display-font text-4xl sm:text-6xl">Catch the seven stars</h2><p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/55">Tap each glowing star to collect it. Find all seven to reveal a tiny wish.</p><div className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-3">{Array.from({length:7},(_,i)=><button key={i} onClick={()=>collect(String(i))} className={`grid aspect-square place-items-center rounded-2xl border transition ${stars.includes(String(i))?'border-fuchsia-100/50 bg-fuchsia-200/15 text-fuchsia-100':'border-white/10 bg-white/[.03] text-white/50 hover:border-fuchsia-100/40'}`}><Star size={24} fill={stars.includes(String(i))?'currentColor':'none'}/></button>)}</div><div className="mx-auto mt-6 h-1.5 max-w-md overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-200 transition-all" style={{width:progress+'%'}}/></div><p className="mt-3 text-[10px] tracking-widest text-white/45">{stars.length} / 7 STARS FOUND</p>{stars.length===7&&<motion.p initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className="mt-8 text-lg text-fuchsia-100">You found every little light. May your wishes find their way home. 💜</motion.p>}</div></section>
      <section id="wishes" className="px-5 py-24 text-center"><Sparkles className="mx-auto mb-5 text-fuchsia-200" size={25}/><p className="script-font text-5xl text-fuchsia-100 sm:text-6xl">Make a wish, Nishi</p><p className="mt-4 text-xs text-white/50">May every new chapter bring you a little more wonder.</p></section>
      <section id="letter" className="relative px-5 py-28"><div className="mx-auto max-w-3xl rounded-[2rem] border border-fuchsia-100/15 bg-gradient-to-br from-[#281738] to-[#110b19] p-8 text-center shadow-[0_25px_100px_#0008] sm:p-14"><Mail className="mx-auto mb-6 text-fuchsia-200" size={30}/><Eyebrow>SEALED WITH LOVE</Eyebrow><h2 className="script-font text-6xl">One last little thing</h2><p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/60">Some words are better kept in a letter. Open this when you are ready.</p><button onClick={()=>setLetter(v=>!v)} className="mt-8 rounded-full border border-fuchsia-100/40 px-7 py-3 text-[10px] font-bold tracking-[.25em] text-fuchsia-100 transition hover:bg-fuchsia-100/10">{letter?'CLOSE LETTER':'OPEN YOUR LETTER'}</button><AnimatePresence>{letter&&<motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden"><div className="mx-auto mt-8 max-w-xl border-t border-white/10 pt-8 text-left"><p className="script-font text-3xl text-fuchsia-100">Dear Nishi,</p><p className="mt-4 text-sm leading-8 text-white/75">I hope this little world reminds you how special your dreams are. Keep loving what makes you happy, keep shining in your own way, and never stop finding magic in small things. May your days be as colorful as your favorite purple universe.</p><p className="mt-7 script-font text-3xl text-fuchsia-100">With love, Your Bilal 💜</p></div></motion.div>}</AnimatePresence></div></section>
      <section className="px-5 pb-14 text-center"><div className="mx-auto max-w-7xl border-t border-white/10 pt-8"><p className="script-font text-3xl text-fuchsia-100">I Purple You, Nishi</p><p className="mt-3 text-[9px] uppercase tracking-[.3em] text-white/30">A little universe made with love · OT7 forever</p></div></section>
    </main>
    <AnimatePresence>{intro&&<Intro onDone={()=>{sessionStorage.setItem('nishi_v2_intro','1');setIntro(false)}}/>}</AnimatePresence>
    <AnimatePresence>{!intro&&locked&&<PinGate onDone={()=>{sessionStorage.setItem('nishi_v2_unlocked','1');setLocked(false)}}/>}</AnimatePresence>
  </Shell>;
}
export default App;
