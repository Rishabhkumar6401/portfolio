import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Download, Mail, Braces } from "lucide-react";
import { siGithub } from "simple-icons";
import { experience, links, toolbox } from "@/content/profile";
import { notebook } from "@/content/notebook";
import { Atmosphere } from "@/components/Horizon";
import ProjectWalkthrough from "@/components/ProjectWalkthrough";

import PortfolioShell from "@/components/PortfolioShell";
import "./ambient.css";
import "./horizon.css";

function Identity() {
  return (
    <header className="identity-card">
      <Image
        src="/me.jpg"
        alt="Rishabh Kumar"
        width={640}
        height={687}
        unoptimized
        priority
      />
      <div>
        <h1>Rishabh Kumar</h1>
        <p>
          Backend Engineer <span>· 3+ yrs</span>
        </p>
        <div className="direct">
          <a href={links.github} aria-label="GitHub" title="GitHub">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
              <path d={siGithub.path} />
            </svg>
          </a>
          <a href={links.linkedin} title="LinkedIn" aria-label="LinkedIn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2q0-2 2-2M4 9h3v11H4zM5.5 4a1.8 1.8 0 1 0 .01 3.6A1.8 1.8 0 0 0 5.5 4M10 9h3v1.5c1-2.5 7-3 7 3V20h-3v-6q0-4-4-1v7h-3z"
              />
            </svg>
          </a>
          <a
            href={"mailto:" + links.email}
            title={links.email}
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a href={links.resume} download="Rishabh_Kumar_Backend_Engineer.pdf">
            <Download size={15} /> Resume
          </a>
        </div>
      </div>
    </header>
  );
}

function Employment() {
  return (
    <>
      <h2>
        Delta4 Infotech <a href="https://yourgpt.ai/">· YourGPT ↗</a>
      </h2>
      <small>Node.js Backend Developer | Jan 2025 – Present</small>
      <p>
        For nearly two years, I’ve worked on a multi-tenant AI agent platform. I
        built the public REST API, from scoped token permissions to Redis
        caching and rate limits.
      </p>
      <ul>
        <li>
          Cut a MySQL inbox query from <strong>60 s to 0.4 ms</strong> across 20
          million messages.
        </li>
        <li>
          Connected eight messaging channels through webhooks, with live updates
          via Socket.IO.
        </li>
        <li>
          Built WhatsApp Coexistence so businesses could keep their numbers and
          import chat history.
        </li>
        <li>
          Turned a hackathon prototype into a campaign engine for email,
          WhatsApp, SMS and voice.
        </li>
        <li>
          Wrote an OAuth 2.0 library for agent actions in Google, Microsoft 365,
          HubSpot and Zoho.
        </li>
      </ul>
      <details>
        <summary>More engineering notes</summary>
        <p>
          The campaign engine checks credits before each batch of 100 contacts
          and remembers where to resume after a pause. I also moved large
          conversation exports into background jobs that upload to S3.
        </p>
        <p>
          I added Jest regression tests for account takeover and server-side
          request forgery fixes. All three of my 2025 hackathon wins made it
          into production.
        </p>
      </details>
      <h2>Gozoom Technologies</h2>
      <small>{experience[1].role} | Aug 2023 – Jan 2025</small>
      <p>
        I built Node.js APIs, role-based access controls and MySQL and MongoDB
        data models for a B2B commerce platform. I also worked on React screens
        and AWS deployments.
      </p>
      <h2>Education</h2>
      <p>B.Tech in Information Technology, AKGEC, Ghaziabad · 2019–2023</p>
    </>
  );
}
function Projects() {
  return (
    <>
      {notebook.projects.map((project) => (
        <article key={project.slug}>
          <h2>
            <a href={project.url}>{project.name} ↗</a>
          </h2>
          <small>
            {"employer" in project
              ? project.employer + " · " + project.timeline
              : project.category}
          </small>
          <p>{project.summary}</p>
          <small>{project.stack}</small>
          {project.slug !== "yourgpt" && (
            <ProjectWalkthrough project={project.slug} />
          )}
          {"repo" in project && <a href={project.repo}>GitHub ↗</a>}
        </article>
      ))}
    </>
  );
}
export default function Home() {
  return (
    <main className="horizon">
      <picture className="panorama">
        <img alt="" src="/hilltop.webp" fetchPriority="high" />
      </picture>
      <div className="notebook">
        <Identity />
        <PortfolioShell
          experience={<Employment />}
          projects={<Projects />}
          skills={
            <>
              {toolbox.map((t) => (
                <p key={t.label}>
                  <strong>{t.label}</strong>
                  <br />
                  {t.items}
                </p>
              ))}
              <Link href="/tools" className="tools-route">
                <Braces size={17} />
                My developer tools <ArrowUpRight size={16} />
              </Link>
            </>
          }
          contact={
            <>
              <p>
                I’m open to backend roles. Email is the easiest way to reach me.
              </p>
              <p>
                <a href={"mailto:" + links.email}>{links.email}</a>
              </p>
              <p>
                <a href={links.linkedin}>LinkedIn ↗</a> ·{" "}
                <a href={links.github}>GitHub ↗</a> ·{" "}
                <a href={links.resume}>Résumé ↗</a>
              </p>
            </>
          }
        />
      </div>
      <Atmosphere />
    </main>
  );
}
