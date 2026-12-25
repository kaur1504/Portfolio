import {useState,useEffect} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {House,User,Wrench,Briefcase,FolderKanban,Mail,Sun,Moon,Download} from 'lucide-react'
import {resume} from '../data/content'
const items=[['Home',House],['About',User],['Skills',Wrench],['Experience',Briefcase],['Projects',FolderKanban],['Contact',Mail]]
export default function Navbar(){
const {pathname}=useLocation()
const [active,setActive]=useState('home')
const [dark,setDark]=useState(()=>{try{return localStorage.theme!=='light'}catch{return true}})
useEffect(()=>{document.documentElement.classList.toggle('dark',dark);try{localStorage.theme=dark?'dark':'light'}catch{}},[dark])
useEffect(()=>{if(pathname!=='/'){setActive('projects');return}
const on=()=>{let a='home';items.forEach(([n])=>{const el=document.getElementById(n.toLowerCase());if(el&&el.getBoundingClientRect().top<200)a=n.toLowerCase()});if(innerHeight+scrollY>=document.body.scrollHeight-4)a='contact';setActive(a)}
on();addEventListener('scroll',on);return()=>removeEventListener('scroll',on)},[pathname])
return <header className="sticky top-0 z-10 bg-bg/90 backdrop-blur border-b border-line"><nav className="wrap flex items-center gap-2 py-2">
<div className="flex flex-1 justify-between gap-1 rounded-2xl border border-line bg-card p-1">{items.map(([n,I])=>{const id=n.toLowerCase(),on=active===id
return <Link key={n} to={`/#${id}`} aria-label={n} aria-current={on?'location':undefined} className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-2 py-2 text-sm font-semibold ${on?'bg-blue text-bg':'text-mute hover:text-blue'}`}><I size={17}/><span className="hidden md:inline">{n}</span></Link>})}</div>
<a className="btn" href={resume} download aria-label="Download resume as PDF"><Download size={16}/><span className="hidden lg:inline">Resume</span></a>
<button className="btn" onClick={()=>setDark(!dark)} aria-label="Toggle theme">{dark?<Sun size={16}/>:<Moon size={16}/>}</button>
</nav></header>}
