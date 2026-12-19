import Desk from "@/components/Desk";
import { Journal, Links, Switcher } from "../Journal";
import "@fontsource/press-start-2p/latin-400.css";

export default function Home() {
  return (
    <main className="folio pixel">
      <Switcher active={3} />
      <div className="opening">
        <div>
          <small>
            PLAYER 01 <span>♥ ♥ ♥</span>
          </small>
          <h1>
            Rishabh
            <br />
            Kumar<span>_</span>
          </h1>
          <h2>Backend Engineer</h2>
          <p>
            I build APIs at YourGPT and run OpenInvite from Chandigarh, India.
          </p>
          <Links />
        </div>
        <div>
          <Desk />
          <div className="hint">↑ Try the lamp or pet the cat</div>
        </div>
      </div>
      <Journal />
    </main>
  );
}
