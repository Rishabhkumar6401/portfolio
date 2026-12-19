import Image from "next/image";
import Link from "next/link";
import { experience, links } from "@/content/profile";
import SeatRace from "@/components/SeatRace";
import Sunset from "@/components/Sunset";
import "@fontsource/jersey-10/latin-400.css";
import "../sunset.css";

function Projects() {
  return (
    <>
      <article>
        <small>01 • PostgreSQL / Node.js / Redis / BullMQ</small>
        <h3>TicketRush</h3>
        <p>
          What happens when 5,000 buyers want the same 500 tickets? I compared
          four booking strategies with k6. The simplest approach oversold by
          4,500. An atomic SQL update sold <strong>exactly 500 seats</strong>{" "}
          and had the lowest latency.
        </p>
        <SeatRace />
        <details>
          <summary>Payments and retries</summary>
          <p>
            I combined idempotency keys, row locks and Razorpay webhook
            verification to guard against duplicate charges. BullMQ handles
            email and refund retries.
          </p>
        </details>
        <a href={links.github + "/TicketRush"}>Source code ↗</a>{" "}
        <a href="https://ticketrush.pages.dev/">Live demo ↗</a>
      </article>
      <article>
        <small>02 • Cloudflare Workers / D1 / Razorpay / Clerk</small>
        <h3>OpenInvite</h3>
        <p>
          I built and run a digital invitation platform with paying customers.
          Parallel queries and edge caching cut load times from about 10 seconds
          to <strong>4–5 seconds</strong>.
        </p>
        <details>
          <summary>Payment checks and tests</summary>
          <p>
            I verify webhook signatures, reject replays and check the amount on
            the server. The backend has 560+ tests. I also built an
            OAuth-enabled MCP server so I can query analytics from ChatGPT.
          </p>
        </details>
        <a href="https://openinvite.in/">Visit OpenInvite ↗</a>
      </article>
      <article>
        <small>03 • Express / MySQL / Redis / Socket.IO</small>
        <h3>YourGPT</h3>
        <p>
          At Delta4, I built the public REST API for a multi-tenant AI platform.
          Tokens have scoped permissions, cached lookups and per-token rate
          limits. I also integrated eight messaging channels through webhooks.
        </p>
        <a href="https://yourgpt.ai/">Visit YourGPT ↗</a>
      </article>
      <Link href="/tools">Explore my developer tools ↗</Link>
    </>
  );
}

export default function Home() {
  return (
    <Sunset>
      <Projects />
      <div>
        {experience.map((job) => (
          <article key={job.place}>
            <small>{job.dates}</small>
            <h3>{job.role}</h3>
            <strong>{job.place}</strong>
            <ul>
              {job.bullets.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div>
        <div className="player">
          <Image src="/me.jpg" alt="Rishabh Kumar" width={88} height={88} />
          <div>
            <h3>Rishabh Kumar</h3>
            <small>Backend Engineer • Chandigarh, India</small>
          </div>
        </div>
        <p>
          I’ve spent 3+ years building production backends. At YourGPT, I work
          on the parts that connect AI agents to the outside world, from
          WhatsApp conversations to Google Calendar actions.
        </p>
        <p>
          One fix I’m proud of took an inbox query from{" "}
          <strong>60 seconds to 0.4 milliseconds</strong> across 20 million
          messages.
        </p>
        <p>
          After work I run OpenInvite, a digital invitation platform I built
          solo. It’s where I’ve learned firsthand what it takes to support
          paying customers.
        </p>
        <small>My everyday stack</small>
        <p>TypeScript, Node.js, Express, MySQL, Redis, AWS and Docker.</p>
        <a href={links.resume}>Read my résumé ↗</a>
      </div>
      <div>
        <h3>Let’s talk.</h3>
        <p>
          I’m open to backend engineering roles. Send me a note about your team
          and what you’re building.
        </p>
        <p>
          <a href={"mailto:" + links.email}>{links.email} ↗</a>
        </p>
        <a href={links.linkedin}>LinkedIn ↗</a>{" "}
        <a href={links.github}>GitHub ↗</a>
      </div>
    </Sunset>
  );
}
