import { experience, links, toolbox } from "./profile";
const portfolioProjects = [
  {
    name: "YourGPT",
    slug: "yourgpt",
    employer: "Delta4 Infotech",
    timeline: "Jan 2025 – Present",
    summary:
      "I built the public REST API and connected eight messaging channels to the live inbox. I also built the campaign engine that sends email, WhatsApp, SMS and voice messages in batches of 100 contacts.",
    stack: "Node.js · TypeScript · MySQL · Redis · Socket.IO",
    url: "https://yourgpt.ai/",
  },
  {
    name: "TicketRush",
    category: "Event ticketing",
    slug: "ticket",
    summary:
      "I compared four booking strategies under load with k6. With 5,000 simulated buyers and 500 seats, the atomic SQL update sold exactly 500 with the lowest latency.",
    stack: "Node.js · PostgreSQL · Redis · BullMQ",
    url: "https://ticketrush.pages.dev/",
    repo: links.github + "/TicketRush",
  },
  {
    name: "OpenInvite",
    category: "Digital invitations",
    slug: "invite",
    summary:
      "I run this invitation platform for paying customers. Parallel queries and edge caching cut page loads from about 10 seconds to 4–5 seconds. I also added payment verification and replay protection.",
    stack: "Workers · D1 · Razorpay · Clerk",
    url: "https://openinvite.in/",
  },
] as const;
export const notebook = {
  experience,
  projects: portfolioProjects,
  stack: toolbox,
};
