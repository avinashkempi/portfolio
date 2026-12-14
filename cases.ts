import { portfolioData as data } from "./portfolio";

export const layers = [
  {
    name: "Interface",
    tech: "React · React Native · TypeScript",
    copy: "A spoken request in a browser. An attendance sheet on a phone. I design the interaction around the person doing the work.",
    project: 1,
  },
  {
    name: "Application",
    tech: "Node.js · Express · Python",
    copy: "I turn operating rules into API workflows, from coordinating shopfloor issues to organizing a client brief.",
    project: 2,
  },
  {
    name: "Intelligence",
    tech: "LangChain · Groq API · Python",
    copy: "I use agent orchestration and low-latency inference to convert conversational input into structured requirements.",
    project: 0,
  },
  {
    name: "Data",
    tech: "MongoDB Atlas · Neon Postgres",
    copy: "I model the records that outlast a session, from client requirements to the day-to-day records of a school.",
    project: 0,
  },
  {
    name: "Infrastructure",
    tech: "Cloudflare Pages · Render · Firebase",
    copy: "I carry products through hosting, service integration, notifications and distribution to the people who use them.",
    project: 1,
  },
];

export type Scene = "voice" | "school" | "factory";
type Step = { name: string; tech: string; copy: string };
export interface Study {
  id: string;
  scene: Scene;
  title: string;
  tag: string;
  headline: string;
  intro: string;
  problem: string;
  ownership: string;
  decisions: [string, string][];
  outcome: string;
  steps: Step[];
}
export const studies: Study[] = [
  {
    id: "whatelse",
    scene: "voice",
    title: "WhatElse",
    tag: "Applied AI",
    headline: "Voice in. Structured work out.",
    intro:
      "A voice-first agent turns client conversations into requirements a freelancer can act on.",
    problem:
      "A client describes a deadline, a feature and a goal in the same breath. Before the freelancer can scope the job, someone has to untangle the request.",
    ownership:
      "I built the path from voice input through agent orchestration to a persisted brief, then deployed the responsive web interface during the Scaler × Wispr Flow hackathon.",
    decisions: [
      [
        "Keep the conversation moving",
        "I used Groq for low-latency inference and LangChain to coordinate the work of categorizing the request.",
      ],
      [
        "Give the brief a life beyond the conversation",
        "The React interface presents requirements in groups. Neon Postgres keeps the structured information available beyond the interaction.",
      ],
    ],
    outcome:
      "A live product and a finalist finish at the Scaler × Wispr Flow Hackathon.",
    steps: [
      {
        name: "Capture",
        tech: "React + Vite · Cloudflare Pages",
        copy: "The web interface accepts the client’s spoken description of a project.",
      },
      {
        name: "Orchestrate",
        tech: "Python · LangChain",
        copy: "A Python application coordinates agents that turn conversational requirements into categories.",
      },
      {
        name: "Infer",
        tech: "Groq API",
        copy: "The orchestration layer calls the model to interpret the request and identify the work it describes.",
      },
      {
        name: "Organize",
        tech: "Neon Postgres · React",
        copy: "The application persists structured requirements and presents a categorized workflow to the freelancer.",
      },
    ],
  },
  {
    id: "sgv-school-app",
    scene: "school",
    title: "SGV School",
    tag: "Mobile product",
    headline: "Built from scratch. Used by 500+ people.",
    intro:
      "A school management app I designed, engineered and released for students and staff across two campuses.",
    problem:
      "Attendance, fees, reports and campus updates are recurring parts of running a school. As a director and technology lead, I had to make these tasks work together on the phones students and staff use every day.",
    ownership:
      "I owned product design, React Native development, the backend, notifications and the Google Play release. I continue to run the product alongside the school.",
    decisions: [
      [
        "Bring daily tasks together",
        "I used React Native and Expo to put attendance, fees, exam results and a campus feed in a single mobile application.",
      ],
      [
        "Separate records from notifications",
        "The Node.js backend handles application workflows with MongoDB Atlas for records and Firebase Cloud Messaging for push notifications.",
      ],
    ],
    outcome:
      "More than 500 students and staff use the production app. I’m now refactoring the single-school codebase for multi-tenant use.",
    steps: [
      {
        name: "Mobile app",
        tech: "React Native · Expo",
        copy: "The school community accesses attendance, payment status, reports and campus posts on mobile.",
      },
      {
        name: "Application API",
        tech: "Node.js · Express · Render",
        copy: "The application backend handles requests from the mobile modules.",
      },
      {
        name: "Records",
        tech: "MongoDB Atlas",
        copy: "School records persist in the data layer, accessed through the application API.",
      },
      {
        name: "Notifications",
        tech: "Firebase Cloud Messaging",
        copy: "Push notifications give the backend a channel back to the mobile app.",
      },
    ],
  },
  {
    id: "agco-shopfloor",
    scene: "factory",
    title: "AGCO Shopfloor",
    tag: "Forward deployed",
    headline: "One view across manufacturing units.",
    intro:
      "An enterprise platform for teams to coordinate work and track issues across manufacturing units.",
    problem:
      "Teams working across multiple manufacturing units needed a way to coordinate operations while keeping individual issues visible. The delivery window was tight.",
    ownership:
      "At Deloitte I architected and built the full-stack application, translating multi-unit requirements into an operational interface and the services behind it.",
    decisions: [
      [
        "Keep operations and issues together",
        "I brought team coordination and issue tracking into the same React and TypeScript interface.",
      ],
      [
        "Centralize workflow logic",
        "I used Node.js and Express for the application layer, backed by MongoDB for operational data.",
      ],
    ],
    outcome:
      "Delivered a production platform supporting team operations and issue tracking across multiple manufacturing units.",
    steps: [
      {
        name: "Report",
        tech: "React · TypeScript",
        copy: "A team member records an issue in the operational interface.",
      },
      {
        name: "Coordinate",
        tech: "Node.js · Express",
        copy: "The application layer coordinates the workflow across the relevant manufacturing units.",
      },
      {
        name: "Update",
        tech: "MongoDB",
        copy: "The application stores the updated issue and exposes its status to the team.",
      },
    ],
  },
];
export function project(id: string) {
  return data.projects.find((p) => p.id === id)!;
}
export const competitors = data.hackathons.filter(
  (h) => h.participation === "competitor",
);
export const finalists = competitors.filter((h) => h.outcome === "finalist");
