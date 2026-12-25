import {useState,useEffect} from 'react'
import {useParams,Link,Navigate} from 'react-router-dom'
import {ResponsiveContainer,BarChart,Bar,LineChart,Line,XAxis,YAxis,Tooltip,Legend,CartesianGrid} from 'recharts'
import {Target,Database,LayoutDashboard,Brain,Cog,Lightbulb} from 'lucide-react'
import {projects} from '../data/content'
import {Tags} from '../components/ui'
import {Flow} from './Home'
const icons=[Target,Target,Database,LayoutDashboard,Brain,Cog,Lightbulb]
const extra={
'customer-analytics':{stats:[['5','data sources'],['7','dashboard modules'],['4','AI use cases']],title:'Questions this view is designed to explore',rows:[['Which channels bring customers in?','Source-wise performance'],['Where do customers need help?','Support analytics'],['What are customers saying?','Reviews and voice of customer'],['Who might stop buying?','Churn prediction use case']]},
'manpower-analytics':{stats:[['Shift','level deployment view'],['What-if','scenario modelling'],['Drill-down','analysis']],title:'Decisions it supports',rows:[['How many people per shift?','Deployment against production target'],['Where is cost rising?','Labour cost by worker category'],['Why was a target missed?','Deviation and drill-down analysis'],['What if the mix changes?','Predictive simulator']]},
'demand-forecasting':{stats:[['~100k','orders'],['9','relational tables'],['2','forecasting models']],title:'How the two models and metrics differ',rows:[['ARIMA','Statistical model of past values and errors; easier to interpret'],['LSTM','Neural network that can learn non-linear patterns; needs more data'],['RMSE','Typical error in demand units; penalises large misses'],['MAPE','Average percentage error; unstable when actual demand is near zero']]}}
const cats=[['PW',100,130,11,'#3b82f6'],['Time Rate',50,70,10,'#f59e0b'],['Piece Rate',10,30,13,'#10b981'],['FTC (hypothetical)',0,30,9,'#14b8a6'],['C-OFF/OT',20,35,8,'#8b5cf6']] // made up: name, baseline, max, output per unit, colour
const base=cats.map(c=>c[1])
const sum=m=>m.reduce((a,b)=>a+b,0)
const output=m=>sum(m.map((n,i)=>n*cats[i][3]))
const optimise=(m,target)=>{const r=[...m];[...cats.keys()].sort((a,b)=>cats[b][3]-cats[a][3]).forEach(i=>{const need=Math.ceil((target-output(r))/cats[i][3]);if(need>0)r[i]+=Math.min(need,cats[i][2]-r[i])});return r}
const Chart=({children})=><div className="h-64 card my-4"><ResponsiveContainer>{children}</ResponsiveContainer></div>
function Simulator(){const [m,setM]=useState(base);const [target,setTarget]=useState(2100);const [best,setBest]=useState(null)
const out=output(m),total=sum(m),gap=Math.max(target-out,0)
const set=(i,v)=>{setM(m.map((x,j)=>j===i?v:x));setBest(null)}
const tiles=[['Estimated production',out],['Total manpower',total],['Output per unit',total?(out/total).toFixed(2):0],['Required per unit',total?(target/total).toFixed(2):'n/a'],['Target achievement',Math.round(out/target*100)+'%'],['Shortfall',gap]]
const rows=[['Baseline',base],['Configured',m],...(best?[['Recommended',best]]:[])].map(([name,v])=>({name,...Object.fromEntries(cats.map((c,i)=>[c[0],v[i]]))}))
return <div className="card my-6"><h3>Predictive analytics and what-if simulator (illustrative sample data)</h3>
<label className="block text-sm my-3">Production target: {target}<input type="range" min="1500" max="2800" step="10" value={target} className="w-full" onChange={e=>{setTarget(+e.target.value);setBest(null)}}/></label>
<div className="grid md:grid-cols-2 gap-4"><div>{cats.map(([n,b,max,,c],i)=><label key={n} className="block text-sm mb-3"><span style={{color:c}}>■</span> {n}: {m[i]} <span className="text-mute">(baseline {b})</span><input type="range" min="0" max={max} value={m[i]} className="w-full" onChange={e=>set(i,+e.target.value)}/></label>)}
<div className="flex flex-wrap gap-2"><button className="btn primary" onClick={()=>setBest(optimise(m,target))}>Find optimum workforce mix</button><button className="btn" onClick={()=>{setM(base);setBest(null)}}>Reset all</button></div></div>
<div className="grid grid-cols-2 gap-2 content-start" aria-live="polite">{tiles.map(([l,v])=><div key={l} className="card"><p className="text-xs text-mute">{l}</p><p className="text-xl font-extrabold">{v}</p></div>)}</div></div>
{best&&<p className="card mt-3 text-sm">{output(best)>=target?'Recommended mix meets the target':'Target cannot be met within the category limits'}: {cats.map((c,i)=>`${c[0]} ${best[i]}`).join(', ')}.</p>}
<h3 className="mt-5">Workforce composition: baseline, configured and recommended</h3>
<Chart><BarChart layout="vertical" data={rows}><XAxis type="number"/><YAxis type="category" dataKey="name" width={100}/><Tooltip/><Legend/>{cats.map(c=><Bar key={c[0]} dataKey={c[0]} stackId="a" fill={c[4]}/>)}</BarChart></Chart></div>}
const demand=[['M1',100,104],['M2',118,112],['M3',111,117],['M4',135,128],['M5',129,133],['M6',150,143],['M7',null,149],['M8',null,156]].map(([m,actual,predicted])=>({m,actual,predicted}))
export default function CaseStudy(){const {id}=useParams();const p=projects.find(x=>x.id===id);useEffect(()=>{if(p)document.title=`${p.title} | Shubhneet Kaur`;return()=>{document.title='Shubhneet Kaur | Data Analytics and AI Portfolio'}},[p])
if(!p)return <Navigate to="/" replace/>
return <article className="sec"><Link to="/#projects" className="btn mb-6">Back to projects</Link><h1 className="text-3xl font-extrabold mb-2">{p.title}</h1><p className="text-mute mb-4">{p.cat}</p><Tags list={p.tech}/>
{p.live&&<div className="flex gap-3 mt-3"><a className="btn primary" href={p.live} target="_blank" rel="noreferrer">Open ForecastPro</a><a className="btn" href={p.notebook} target="_blank" rel="noreferrer">Open notebook</a></div>}
<div className="grid grid-cols-3 gap-3 mt-6">{extra[id].stats.map(([n,l])=><div key={l} className="card text-center"><p className="text-2xl font-extrabold text-blue">{n}</p><p className="text-xs text-mute">{l}</p></div>)}</div>
<div className="grid md:grid-cols-2 gap-4 mt-6">{p.sections.map(([h,t],i)=>{const I=icons[i]||Lightbulb;return <section key={h} className="card"><I className="text-blue mb-3"/><h3>{h}</h3><p className="text-mute text-sm">{t}</p></section>})}</div>
<h2 className="mt-10">{extra[id].title}</h2><dl className="card divide-y divide-line">{extra[id].rows.map(([q,a])=><div key={q} className="py-3 grid sm:grid-cols-2 gap-1"><dt className="font-semibold">{q}</dt><dd className="text-mute text-sm">{a}</dd></div>)}</dl>
{id==='customer-analytics'&&<div className="mt-8 space-y-3 text-center"><div className="grid grid-cols-2 md:grid-cols-5 gap-2">{['Shopify','Zoho Desk','WhatsApp','Google Business Profile','Vinculum'].map(s=><div className="card text-sm" key={s}>{s}</div>)}</div><p className="text-blue">↓</p><div className="card border-blue">Unified analytics layer</div><p className="text-blue">↓</p><div className="grid md:grid-cols-4 gap-2">{['Customer analytics','Support analytics','Reviews','Market trends','Cross-channel insights','Source-wise performance','AI-assisted insights'].map(s=><div className="card text-sm" key={s}>{s}</div>)}</div></div>}
{id==='manpower-analytics'&&<Simulator/>}
{id==='demand-forecasting'&&<div className="mt-8"><Flow steps={['Clean','Explore','Engineer features','Forecast','Evaluate']}/><h3 className="mt-6">Actual vs predicted demand and forecast (illustrative, not model results)</h3><Chart><LineChart data={demand}><CartesianGrid strokeOpacity={.2}/><XAxis dataKey="m"/><YAxis/><Tooltip/><Legend/><Line dataKey="actual" stroke="#3b82f6"/><Line dataKey="predicted" stroke="#f59e0b" strokeDasharray="5 4"/></LineChart></Chart></div>}
</article>}
