import Image from "next/image";
import {Journal,Links,Switcher} from "../Journal";
import Editor from "@/components/Editor";
export default function Workspace(){
 return <main className="folio studio">
   <Switcher active={1}/>
   <div className="desktop">
    <div className="titlebar"><i/><i/><i/><span>rishabh@localhost ~ /portfolio</span></div>
    <div className="deskLayout">
     <header>
      <Image src="/me.jpg" alt="Rishabh Kumar" width={104} height={104} priority/>
      <h1>Rishabh Kumar</h1>
      <h2>Backend Engineer</h2>
      <p>Chandigarh, India</p>
      <Links/>
      <aside>Stack</aside>
      <p>Node.js · TypeScript · Redis · MySQL · PostgreSQL · AWS</p>
     </header>
     <Editor><Journal/></Editor>
    </div>
   </div>
 </main>
}
