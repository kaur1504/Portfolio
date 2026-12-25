import {useEffect,lazy,Suspense} from 'react'
import {Routes,Route,useLocation,Navigate} from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
const CaseStudy=lazy(()=>import('./pages/CaseStudy'))
export default function App(){const {pathname,hash,key}=useLocation()
useEffect(()=>{const el=hash&&document.getElementById(hash.slice(1));el?el.scrollIntoView({behavior:'smooth'}):window.scrollTo(0,0)},[pathname,hash,key])
return <><Navbar/><main><Suspense fallback={<p className="sec">Loading…</p>}><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:id" element={<CaseStudy/>}/><Route path="*" element={<Navigate to="/"/>}/></Routes></Suspense></main>
<footer className="wrap py-8 border-t border-line flex justify-between text-sm text-mute"><span>Shubhneet Kaur</span><button className="btn" onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Back to top</button></footer></>}
