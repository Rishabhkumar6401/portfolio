"use client";
import { useState, type ReactNode } from "react";
import {Play, FileCode, Terminal} from "lucide-react";
const files=["about.md","projects.ts","career.log","contact.txt"];
export default function Editor({children}:{children:ReactNode}){
 const [tab,setTab]=useState(0);
 const [data,setData]=useState("");
 async function run(){
   setData("Loading…");
   try{
    const res=await fetch("/api/rishabh");
    if(!res.ok)throw Error();
    setData(JSON.stringify(await res.json(),null,2));
   }catch{setData("Request failed. Try again.")}
 }
 return <div className="editor">
   <div className="tabs">{files.map((name,i)=><button key={name} aria-pressed={tab===i} onClick={()=>setTab(i)}><FileCode size={15}/>{name}</button>)}</div>
   <div className={"file tab"+tab}>{children}</div>
   <div className="console"><Terminal size={17}/> GET /api/rishabh <button onClick={run}><Play size={13}/> Run</button></div>
   <div aria-live="polite">{data&&<pre>{data}</pre>}</div>
 </div>
}
