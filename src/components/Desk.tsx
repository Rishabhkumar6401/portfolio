"use client";
import {useState} from "react";

const skyline=[39,51,44,31,68,61,47,70,34,50,59,36,65,60,41,72,53,62];
const lines=[50,23,37,55,30,45,26,42,56];
export default function Desk(){
 const [lit,setLit]=useState(true);
 const [cat,setCat]=useState(false);
 return <div className={"room"+(lit?"":" unlit")}>
  <svg viewBox="0 0 320 236" shapeRendering="crispEdges" aria-label="Pixel art of a developer’s desk overlooking the city at night" role="img">
   <defs>
    <linearGradient id="dusk" x2="0" y2="1"><stop stopColor="#332569"/><stop offset=".55" stopColor="#9962cf"/><stop offset="1" stopColor="#ff9f97"/></linearGradient>
    <linearGradient id="deskTop" x2="0" y2="1"><stop stopColor="#544075"/><stop offset="1" stopColor="#2e2048"/></linearGradient>
    <radialGradient id="light"><stop stopColor="#ffc784" stopOpacity=".8"/><stop offset="1" stopColor="#ff8c58" stopOpacity="0"/></radialGradient>
   </defs>
   <rect x="30" y="6" width="264" height="151" fill="#130f26" stroke="#604381" strokeWidth="4"/>
   <rect x="36" y="12" width="252" height="137" fill="url(#dusk)"/>
   {Array.from({length:54},(_,i)=><rect key={i} x={39+i*47%245} y={14+i*i*13%63} width={i%3?1:2} height="1" fill="#ffddf3" className={i%2?"shine":""}/>)}
   <path fill="#ffe8b4" d="M227 25h14v3h5v5h3v14h-3v5h-5v3h-14v-3h-5v-5h-3V33h3v-5h5z"/>
   {[0,1].map(row=><g key={row}>{skyline.map((v,i)=>{
      const h=row?skyline[17-i]-16:v+5;
      return <g key={i} transform={`translate(${36+i*14} ${149-h})`}>
       <rect width="14" height={h} fill={row?"#29204c":"#634486"}/>
       <rect x="6" y="-6" width="1" height="6" fill="#392552"/>
       {Array.from({length:Math.floor(h/6)*2},(_,j)=><rect key={j} x={3+j%2*6} y={3+Math.floor(j/2)*6} width="3" height="2" fill={(i*j+row+j)%5<2?"#ffa595":"#8861ba"} opacity={j%3?1:.4}/>)}
      </g>})}</g>)}
   <path fill="#201637" d="M36 69h252v4H36zM94 12h6v137h-6zM202 12h6v137h-6z"/>
   <path fill="#755296" d="M24 151h277v5H24z"/>
   <path fill="url(#deskTop)" d="M14 167h292l14 37H0z"/>
   <path fill="#1d1434" d="M0 204h320v8H0zM15 212h18v24H15zM287 212h18v24h-18z"/>
   <path fill="#9264aa" d="M0 203h320v2H0z"/>
   <path fill="#100f25" d="M130 150h32v25h17v5h-66v-5h17z"/>
   <rect x="79" y="86" width="134" height="78" fill="#100f25" stroke="#9780c8" strokeWidth="2"/>
   <rect x="85" y="92" width="122" height="63" fill="#221d43"/>
   <path fill="#473969" d="M85 92h122v6H85zM117 98h1v57h-1z"/>
   {lines.map((w,i)=><g key={i}><rect x="90" y={103+i*5} width={w/3} height="2" fill="#665688"/><rect x={123+(i%3)*5} y={103+i*5} width={w} height="2" fill={["#fd93bc","#ab8bfa","#83e1da","#ffcd87"][i%4]}/></g>)}
   <rect x="124" y="149" width="4" height="4" fill="#b6f9dd" className="shine"/>
   <rect x="199" y="158" width="5" height="2" fill="#84ffd2"/>
   <path fill="#151129" d="M98 184h91l5 14H93z"/>
   {Array.from({length:45},(_,i)=><rect key={i} x={100+i%15*6} y={185+Math.floor(i/15)*4} width="5" height="3" fill={i%6?"#a38ad4":"#f195b1"}/>)}
   <rect x="204" y="185" width="12" height="12" rx="4" fill="#a38ad4"/>
   <path fill="#32203d" stroke="#ae77ab" strokeWidth="2" d="M34 177h30v4H34zM48 177l-22-41 24-29 4 3-22 27 21 40z"/>
   <g className="lampGlow"><ellipse cx="62" cy="156" rx="72" ry="60" fill="url(#light)"/><path fill="#ffbf74" opacity=".24" d="M43 123h27l32 55H28z"/></g>
   <path fill="#ea7387" d="M45 109h15v4h6v5h4v7H39v-7h3v-5h3z"/><rect x="39" y="125" width="31" height="3" fill={lit?"#fff1a6":"#985785"}/>
   <path fill="#ffc594" d="M57 163h18v6h6v10h-6v4H57z"/><rect x="74" y="171" width="5" height="5" fill="#523962"/>
   <path className="steam" d="M63 160v-5h-2v-5h2v-5m6 12v-5h-2v-6" stroke="#fff0e5" fill="none"/>
   <g transform="translate(230 133)">
    <path fill="#161129" d="M5 44V13h4V4h4v4h4v4h15V8h4V4h4v20h9v6h6v14h-4v4H0v-4z"/>
    <path fill="#9074bc" d="M9 4h4v5H9zM36 4h4v5h-4zM41 24h8v3h-8zM49 29h5v3h-5z"/>
    <path stroke="#ffdb77" strokeWidth={cat?4:1} d="M13 23h5m10 0h5"/>
    <path fill="#ee8099" d="M21 27h4v2h-4z"/>
    <path className="tail" strokeWidth="6" stroke="#161129" fill="none" d="M48 43h13v-6h5V16h6"/>
    <text x="30" y="-2" fill="#ffbfde" fontSize="13">{cat?"♥":"z z"}</text>
   </g>
  </svg>
  <button className="lampHit" aria-label="Toggle desk lamp" aria-pressed={lit} onClick={()=>setLit(!lit)}/>
  <button className="catHit" aria-label="Pet the cat" aria-pressed={cat} onClick={()=>setCat(!cat)}/>
 </div>
}
