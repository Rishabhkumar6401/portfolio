import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  Mail,
  Plus,
  Ticket,
  MailOpen,
  Bot,
  Braces,
} from "lucide-react";
import { siGithub } from "simple-icons";
import { experience, links, projects } from "@/content/profile";

import "./portfolio.css";
const work = [
  {
    name: "TicketRush",
    type: "Concurrency",
    result: "5,000 simulated buyers competed for 500 seats. Exactly 500 sold.",
    detail:
      "I benchmarked four booking strategies with k6. The naive version oversold by 4,500 seats. An atomic SQL update sold exactly 500 and had the lowest latency. I moved refunds and ticket emails to BullMQ with automatic retries.",
    stack: "PostgreSQL · Redis · BullMQ · Docker",
    url: links.github + "/TicketRush",
    demo: "https://ticketrush.pages.dev/",
  },
  {
    name: "OpenInvite",
    type: "Payments",
    result:
      "I built and run a digital invitation platform with paying customers.",
    detail:
      "Parallel queries and edge caching cut page loads from about 10 seconds to 4–5 seconds. I verify Razorpay webhooks, check amounts on the server and guard against replay. The backend has 560+ tests.",
    stack: "Workers · D1 · Razorpay · Clerk",
    url: "https://openinvite.in/",
  },
  {
    name: "YourGPT",
    type: "API design",
    result: "I built the public REST API for a multi-tenant AI platform.",
    detail: projects[0].built + " " + projects[0].how,
    stack: projects[0].stack,
    url: "https://yourgpt.ai/",
  },
];

export function Journal() {
  return (
    <div className="journal">
      <section>
        <h2>About me</h2>
        <p>
          I’m Rishabh. For the past three years I’ve been building backends in{" "}
          <strong>Node.js</strong> and <strong>TypeScript</strong>. At{" "}
          <a href="https://yourgpt.ai/">YourGPT ↗</a>, I work on the public API,
          real-time messaging and integrations for AI agents.
        </p>
        <p>
          One of my favorite fixes was getting a MySQL inbox query from{" "}
          <strong>60 seconds to 0.4 ms</strong> across 20 million messages.
        </p>
        <p>
          Outside work, I run <a href="https://openinvite.in/">OpenInvite ↗</a>,
          a digital invitation platform I built solo. It has paying customers,
          so I’m also the person who makes sure payments go through.
        </p>
      </section>
      <section id="work">
        <h2>Selected projects</h2>
        {work.map((item, i) => {
          const Icon = [Ticket, MailOpen, Bot][i];
          return (
            <article key={item.name}>
              <div className={"art art" + i}>
                <Icon size={30} />
              </div>
              <div>
                <h3>
                  <a href={item.url}>
                    {item.name} <ArrowUpRight size={18} />
                  </a>
                </h3>
                <p>
                  {i === 0
                    ? "I tested four ways to reserve concert tickets. With 5,000 simulated buyers racing for 500 seats, the winning approach sold exactly 500."
                    : i === 1
                      ? "I cut page loads from 10 seconds to 4–5 seconds with parallel queries and edge caching. I also wrote 560+ backend tests."
                      : item.result}
                </p>
                <aside>{item.stack}</aside>
                <details>
                  <summary>
                    <Plus size={15} /> Implementation notes
                  </summary>
                  <p>
                    {i === 1
                      ? "I verify Razorpay webhooks, check amounts on the server and guard against replay. I also built an OAuth-enabled MCP server to query the site’s analytics from ChatGPT."
                      : item.detail}
                  </p>
                  {item.demo && <a href={item.demo}>Live demo ↗</a>}
                </details>
              </div>
            </article>
          );
        })}
        <Link className="more" href="/tools">
          <Braces size={18} /> Try my developer tools <ArrowUpRight size={16} />
        </Link>
      </section>
      <section id="experience">
        <h2>Experience & education</h2>
        {experience.map((job) => (
          <div className="entry" key={job.place}>
            <aside>{job.dates}</aside>
            <h3>{job.role}</h3>
            <strong>{job.place}</strong>
            {job.bullets.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        ))}
      </section>
      <section id="contact">
        <h2>Get in touch</h2>
        <p>I’m open to backend engineering roles.</p>
        <a href={"mailto:" + links.email}>{links.email} ↗</a>
      </section>
    </div>
  );
}

export function Switcher({ active }: { active: number }) {
  return (
    <nav className="switcher" aria-label="Compare portfolio designs">
      {["Workspace", "Cinema", "Pixel desk", "Sunset"]
        .map((label, i) => (
          <Link
            key={label}
            href={["/workspace", "/cinema", "/desk", "/sunset"][i]}
            aria-current={active === i + 1 ? "page" : undefined}
          >
            {i + 1} {label}
          </Link>
        ))
        .reverse()}
    </nav>
  );
}
export function Links() {
  return (
    <div className="links">
      <a href={links.resume} download="Rishabh_Kumar_Backend_Engineer.pdf">
        <Download size={17} /> Resume
      </a>
      <a href={links.github} aria-label="GitHub">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <path d={siGithub.path} />
        </svg>
      </a>
      <a href={links.linkedin} aria-label="LinkedIn">
        <b>in</b>
      </a>
      <a href={"mailto:" + links.email} aria-label="Email">
        <Mail size={22} />
      </a>
    </div>
  );
}
