import { useState, useEffect } from "react";

const PHOTO = "img/headshot-cutout.webp";
const EMAIL = "khushi.jindal.ug24@nsut.ac.in";
const GH = "https://github.com/UdayiniKhushi";
const SOCIAL = [["GitHub",GH],["LinkedIn","https://linkedin.com/in/khushi-jindal"],["LeetCode","https://leetcode.com/u/ihsuhk"]];
// GitHub, LinkedIn, LeetCode (from Simple Icons), same order as SOCIAL
const ICONS = [
 "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
 "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
 "M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z",
];
const muted = "text-neutral-700 dark:text-neutral-400";
const card = "rounded-3xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900";
const btn = "inline-block rounded-full px-6 py-3 text-sm font-semibold bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 hover:opacity-80";
const Hi = ({children}) => <span className="font-accent font-medium text-neutral-900 dark:text-cream">{children}</span>;
const H2 = ({children}) => <h2 className="text-3xl sm:text-5xl tracking-tight text-center mb-12">{children}</h2>;

const projects = [
 {name:"Thumbly", kind:"thumb", tags:["React","FastAPI","SQLModel"], live:"https://thumblythumbnail.vercel.app/", code:GH+"/Thumbly",
  text:"An AI thumbnail generator for YouTube, Reels and square posts, with live progress over Server-Sent Events and JWT sign-in."},

 {name:"Intelli-Doc", kind:"doc", tags:["LangChain","Qdrant","Docker"], code:GH+"/IntelliDoc-RAG",
  text:"Ask questions about your PDFs. A FastAPI backend with semantic search, packaged in Docker."}
];

function Art({kind}){
  const b="rounded-lg bg-neutral-300 dark:bg-neutral-700";
  return <div aria-hidden="true" className="h-56 rounded-2xl bg-neutral-200/60 dark:bg-neutral-950 relative overflow-hidden flex items-center justify-center gap-3">
    {kind==="thumb" && <><div className={b+" w-40 h-24"}/><div className={b+" w-16 h-28"}/><div className={b+" w-20 h-20"}/></>}
    {kind==="doc" && <><div className="w-28 h-40 rounded-lg border border-neutral-400 dark:border-neutral-700 p-3 space-y-2">{[90,70,100,60,85,75].map((w,i)=><div key={i} className={b+" h-2"} style={{width:w+"%"}}/>)}</div><div className="space-y-3"><div className={b+" w-28 h-9"}/><div className="w-36 h-16 rounded-lg bg-cream"/></div></>}
  </div>;
}

const stack = ["JavaScript","React","Python","FastAPI","Java","Tailwind CSS","Docker","LangChain","Qdrant","Scikit-Learn","Git"];
const steps = [
 ["01","Understand","Pin down the user and the problem before writing code."],
 ["02","Build","React on the front, FastAPI behind it, AI where it helps."],
 ["03","Ship","Deploy on Vercel or Render, then improve from feedback."]];
const wins = [
 ["Uber She++ 2024","Shortlisted for the national screening round."],
 ["Flipkart GWC 7.0","Qualified for Level 1 of the Engineering Track."],
 ["NSUT Ideathon","Pre-finalist, top 150 teams, with a legal-tech automation idea."]];
const roles = [
 ["Head of Marketing","HackGyanVerse","Jun 2026 to now","Leading outreach for a 500-student tech community with a 10-member core team."],
 ["Campus Ambassador","ChaiAurCode, NSUT","Dec 2025 to now","Organized 3+ workshops and grew active participation by 15%."],
 ["Technical Content Intern","Emergx","Jul to Oct 2025","Wrote AI/ML documentation and helped grow organic reach by 48%."]];

export default function App(){
  const [dark,setDark] = useState(true);
  const [open,setOpen] = useState(false);
  useEffect(()=>{document.documentElement.classList.toggle('dark',dark)},[dark]);
  const go = id => e => {e.preventDefault(); setOpen(false); document.getElementById(id).scrollIntoView();};
  const links = [["about","About"],["work","Portfolio"],["experience","Experience"],["contact","Contact"]];
  const nav = links.map(([id,l])=><a key={id} href={"#"+id} onClick={go(id)} className={muted+" hover:text-neutral-950 dark:hover:text-white"}>{l}</a>);
  return <div className="overflow-x-hidden">
    <header className="max-w-6xl mx-auto px-5 py-5 flex justify-between items-center">
      <span className="font-accent font-semibold">Khushi Jindal</span>
      <div className="flex gap-6 items-center text-sm">
        <nav className="hidden md:flex gap-6">{nav}</nav>
        <button onClick={()=>setDark(!dark)} className={muted}>{dark?"Light mode":"Dark mode"}</button>
        <button onClick={()=>setOpen(!open)} aria-expanded={open} className="md:hidden">Menu</button>
      </div>
    </header>
    {open && <nav className="md:hidden flex flex-col gap-3 px-5 pb-4">{nav}</nav>}

    <section className="glow text-center px-5 pt-10 pb-16">
      <h1 className="text-5xl sm:text-7xl font-medium tracking-tight">Hi, I’m Khushi</h1>
      <p className="font-accent font-medium text-4xl sm:text-7xl text-neutral-900 dark:text-cream mt-1">Full-stack developer</p>
      <div className="mt-10 grid md:grid-cols-[1fr_auto_1fr] gap-8 items-center max-w-6xl mx-auto">
        <p className={muted+" md:text-left"}>Available for internships and new opportunities.</p>
        <div className="mx-auto w-72 h-96 sm:w-80 sm:h-[26rem] lg:w-96 lg:h-[30rem] rounded-t-full bg-gradient-to-b from-neutral-300 dark:from-neutral-800 to-transparent flex items-center justify-center overflow-hidden">
          {PHOTO ? <img src={PHOTO} alt="Khushi Jindal" className="w-full h-full object-cover object-top grayscale"/> : <span className="font-accent text-7xl">KJ</span>}
        </div>
        <div className="md:text-right"><p className={muted+" mb-5"}>I build <Hi>AI-powered web apps</Hi> that are clear to use and reliable underneath.</p><a href={"mailto:"+EMAIL} className={btn}>Get in touch</a></div>
      </div>
    </section>

    <div className="overflow-hidden border-y border-neutral-200 dark:border-neutral-800 py-5">
      <div className="track flex w-max">{[...stack,...stack].map((s,i)=><span key={i} className={muted+" px-8 font-semibold text-lg whitespace-nowrap"}>{s}</span>)}</div>
    </div>

    <main className="max-w-6xl mx-auto px-5">
      <section id="about" className="py-24 text-center">
        <p className="text-2xl sm:text-4xl leading-snug max-w-3xl mx-auto">I’m a B.Tech (MAC) student at <Hi>Netaji Subhas University of Technology</Hi>, class of 2028. <span className={muted}>I like taking an idea all the way from interface to deployed API.</span></p>
        <div className="flex flex-wrap justify-center gap-3 mt-10">{["Frontend","Backend","REST APIs","RAG","Data structures & algorithms","OOP","Operating systems"].map(s=><span key={s} className={card+" !rounded-full px-4 py-2 text-sm"}>{s}</span>)}</div>
      </section>

      <section className="pb-24"><H2>How I work</H2>
        <div className="glow relative grid md:grid-cols-3 gap-5 md:gap-10 py-10">
          <svg aria-hidden="true" viewBox="0 0 120 80" className="hidden md:block absolute z-10 left-[27%] top-0 w-32 text-neutral-900 dark:text-white" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 70C24 30 60 10 106 14"/><circle cx="13" cy="74" r="5"/><circle cx="111" cy="14" r="5"/></svg>
          <svg aria-hidden="true" viewBox="0 0 140 110" className="hidden md:block absolute z-10 left-[60%] top-1/2 w-36 text-neutral-900 dark:text-white" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 40C50 30 98 40 98 66C98 90 66 82 66 56C66 26 84 8 104 12C130 18 108 60 122 94"/><circle cx="8" cy="41" r="5"/><circle cx="124" cy="99" r="5"/></svg>
          {steps.map(([n,t,d],i)=><div key={n} className={card+" p-7 min-h-[16rem] flex flex-col justify-between "+["md:-rotate-3","md:rotate-2 md:-translate-y-4","md:-rotate-1"][i]}>
          <span className="text-3xl">{n}</span><div><h3 className="text-2xl mb-2">{t}</h3><p className={muted}>{d}</p></div></div>)}</div>
      </section>

      <section id="work" className="pb-24"><H2>Selected works</H2>
        <div className="grid md:grid-cols-2 gap-6">{projects.map((p,i)=><article key={p.name} className={card+" p-4 "+"md:col-span-2"}>
          {p.kind==="thumb" ? <a href="img/thumbly-studio.webp" target="_blank" rel="noreferrer" className="block"><img src="img/thumbly-studio.webp" alt="Thumbly studio screen" className="w-full rounded-2xl border border-neutral-200 dark:border-neutral-800"/></a> : <Art kind={p.kind}/>}
          <div className="p-3">
            <h3 className="text-2xl mt-2 mb-2">{p.name}</h3><p className={muted}>{p.text}</p>
            <p className={muted+" text-sm mt-3"}>{p.tags.join(", ")}</p>
            <div className="flex gap-5 mt-4 text-sm font-semibold underline underline-offset-4">{p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}<a href={p.code} target="_blank" rel="noreferrer">Source code</a></div>
          </div></article>)}</div>
      </section>

      <section id="experience" className="pb-24">
        <h2 className="text-3xl sm:text-5xl tracking-tight text-center mb-12">Learning by building <span className={muted}>since 2024</span></h2>
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="max-w-md mx-auto -rotate-2 rounded-3xl p-2 bg-neutral-100 dark:bg-neutral-900"><img src="img/about1.jpg" alt="Khushi Jindal standing" className="w-full aspect-[3/4] object-cover rounded-2xl grayscale"/></div>
            <div className="flex justify-between items-end max-w-md mx-auto mt-8">
              <div className="flex gap-3">{SOCIAL.map(([l,u],i)=><a key={l} href={u} target="_blank" rel="noreferrer" aria-label={l} title={l} className={card+" !rounded-full w-11 h-11 flex items-center justify-center font-semibold text-sm"}><svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d={ICONS[i]}/></svg></a>)}</div>
              <p className="text-right">Khushi Jindal<span className={muted+" block text-sm"}>Full-stack developer</span></p>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-10">
            <p className="text-lg leading-relaxed">A B.Tech student at NSUT who enjoys building <Hi>AI-powered web apps</Hi> with React and FastAPI. Alongside code, I help run developer communities, plan workshops and write technical content.</p>
            <div className="border-l border-neutral-200 dark:border-neutral-800 pl-5">{roles.map(([r,o,w])=><div key={r} className="grid grid-cols-2 sm:grid-cols-[1.4fr_1fr_auto] gap-2 py-4 border-b border-neutral-200 dark:border-neutral-800 text-sm">
              <h3 className="font-semibold">{r}</h3><p className={muted}>{o}</p><p className="col-span-2 sm:col-span-1 sm:text-right">{w}</p></div>)}</div>
          </div>
        </div>
        <h2 className="text-3xl sm:text-5xl tracking-tight text-center mt-24 mb-12">Achievements</h2>
        <div className="grid md:grid-cols-3 gap-5">{wins.map(([t,d])=><div key={t} className={card+" p-6"}><h3 className="font-semibold mb-2">{t}</h3><p className={muted}>{d}</p></div>)}</div>
      </section>
    </main>

    <footer id="contact" className="glow text-center pt-24">
      <h2 className="text-4xl sm:text-6xl tracking-tight">Let’s make it happen</h2>
      <p className={muted+" mt-4 mb-8 px-5"}>Open to internships, collaborations and interesting problems.</p>
      <a href={"mailto:"+EMAIL} className={btn}>Email me</a>
      <p className={muted+" mt-4 text-sm break-all px-5"}>{EMAIL}</p>
      <div className="flex justify-center gap-6 mt-10">{SOCIAL.map(([l,u])=><a key={l} href={u} target="_blank" rel="noreferrer" className="underline underline-offset-4">{l}</a>)}</div>
      <p className="font-accent font-semibold whitespace-nowrap text-[10.5vw] leading-none mt-16 translate-y-[18%]">Khushi Jindal</p>
    </footer>
  </div>;
}
