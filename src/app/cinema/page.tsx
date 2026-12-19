import Image from "next/image";
import {Journal,Links,Switcher} from "../Journal";
import "@fontsource/bebas-neue/latin-400.css";

export default function Cinema(){
 return <main className="folio cinema">
  <Switcher active={2}/>
  <div className="frame">
   <Image src="/me.jpg" alt="Rishabh Kumar" priority fill/>
   <div>
    <small>CHANDIGARH, INDIA &nbsp; / &nbsp; BACKEND ENGINEER</small>
    <h1>Rishabh<br/><span>Kumar</span></h1>
    <p>I build messaging systems at YourGPT.<br/>After hours, I run OpenInvite.</p>
    <Links/>
   </div>
  </div>
  <Journal/>
 </main>
}
