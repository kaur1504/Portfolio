import {motion} from 'framer-motion'
import {Mail,Linkedin,Github,Code2,Globe,Download} from 'lucide-react'
import {links,resume} from '../data/content'
export const Section=({id,title,children})=><motion.section id={id} className="sec" initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><h2>{title}</h2>{children}</motion.section>
export const Resume=()=><a className="btn" href={resume} download><Download size={16}/>Download resume (PDF)</a>
const icons={Email:Mail,LinkedIn:Linkedin,GitHub:Github,LeetCode:Code2,Portfolio:Globe}
export const Profiles=({only})=><div className="flex flex-wrap gap-3">{Object.entries(links).filter(([k])=>!only||only.includes(k)).map(([k,u])=>u?<a key={k} className="btn" href={u} target={k==='Email'?undefined:'_blank'} rel="noreferrer">{(()=>{const I=icons[k];return <I size={16}/>})()}{k}</a>:<span key={k} className="tag">{k}: link to be added</span>)}</div>
export const Tags=({list})=><div>{list.map(t=><span className="tag" key={t}>{t}</span>)}</div>
