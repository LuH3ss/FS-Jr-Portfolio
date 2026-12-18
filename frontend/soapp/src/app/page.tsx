"use client"

import { useEffect, useState } from "react"

type Lang = "es" | "en"

const links = [
  { href: "mailto:lucashess98@gmail.com", label: "lucashess98@gmail.com" },
  { href: "https://github.com/LuH3ss", label: "GitHub" },
  { href: "https://www.linkedin.com/in/lucas-axel-hess/", label: "LinkedIn" },
]

const copy = {
  es: {
    role: "Desarrollador web fullstack junior",
    intro:
      "Desarrollo interfaces y servicios con React, Next.js, TypeScript y Node.js. Integro modelos de lenguaje y agentes para automatizar texto, conversaciones y tareas operativas.",
    stackLabel: "Stack",
    stack:
      "React, Next.js, TypeScript, JavaScript, Node.js, Express, Prisma, PostgreSQL, Python, Groq y Vercel AI SDK.",
    aiLabel: "Inteligencia artificial",
    ai: [
      {
        title: "Modelos de lenguaje",
        detail:
          "Integración con la API de Groq desde Node.js y Express. Las respuestas se envían en streaming y se usan para revisar y reescribir texto.",
      },
      {
        title: "Agentes",
        detail:
          "Agentes en Python y en Next.js, con Vercel AI SDK y Groq. Siguen reglas definidas, atienden conversaciones por WhatsApp o en la web, consultan datos y generan planillas en Excel.",
      },
    ],
    projectsLabel: "Proyectos",
    projects: [
      {
        href: "https://github.com/LuH3ss/agent-reservas",
        name: "Agente de reservas",
        detail:
          "Asistente para reservar mesas, con Next.js, Vercel AI SDK, Groq, Prisma y PostgreSQL.",
      },
      {
        href: "https://lucashess.com.ar",
        name: "lucashess.com.ar",
        detail: "Sitio personal, desarrollado con React, Vite y Tailwind CSS.",
      },
      {
        href: "https://coach-vilma.vercel.app",
        name: "Dra. Vilma G. Duschak",
        detail: "Sitio de coaching ontológico, desarrollado con Next.js.",
      },
    ],
    switchLabel: "EN",
    switchAria: "Cambiar a inglés",
  },
  en: {
    role: "Junior fullstack web developer",
    intro:
      "I build interfaces and services with React, Next.js, TypeScript, and Node.js. I integrate language models and agents to automate text, conversations, and operational tasks.",
    stackLabel: "Stack",
    stack:
      "React, Next.js, TypeScript, JavaScript, Node.js, Express, Prisma, PostgreSQL, Python, Groq, and the Vercel AI SDK.",
    aiLabel: "Artificial intelligence",
    ai: [
      {
        title: "Language models",
        detail:
          "Integration with the Groq API from Node.js and Express. Responses are streamed and used to review and rewrite text.",
      },
      {
        title: "Agents",
        detail:
          "Agents in Python and Next.js, using the Vercel AI SDK and Groq. They follow defined rules, handle WhatsApp or web conversations, query data, and generate Excel spreadsheets.",
      },
    ],
    projectsLabel: "Projects",
    projects: [
      {
        href: "https://github.com/LuH3ss/agent-reservas",
        name: "Reservation agent",
        detail:
          "Table reservation assistant, built with Next.js, the Vercel AI SDK, Groq, Prisma, and PostgreSQL.",
      },
      {
        href: "https://lucashess.com.ar",
        name: "lucashess.com.ar",
        detail: "Personal site, built with React, Vite, and Tailwind CSS.",
      },
      {
        href: "https://coach-vilma.vercel.app",
        name: "Dra. Vilma G. Duschak",
        detail: "Ontological coaching site, built with Next.js.",
      },
    ],
    switchLabel: "ES",
    switchAria: "Switch to Spanish",
  },
} as const

export default function ResumePage() {
  const [lang, setLang] = useState<Lang>("es")
  const [ready, setReady] = useState(false)
  const text = copy[lang]

  useEffect(() => {
    const saved = localStorage.getItem("resume-lang")
    if (saved === "en" || saved === "es") setLang(saved)
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    document.documentElement.lang = lang
    localStorage.setItem("resume-lang", lang)
  }, [lang, ready])

  function toggleLang() {
    setLang((current) => (current === "es" ? "en" : "es"))
  }

  return (
    <article className="mx-auto min-h-screen max-w-2xl px-6 py-20 sm:py-28">
      <header>
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">Buenos Aires</p>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={text.switchAria}
            className="rounded-full border border-neutral-300 px-3 py-1 text-xs tracking-[0.14em] text-neutral-700 uppercase hover:border-neutral-950 hover:text-neutral-950"
          >
            {text.switchLabel}
          </button>
        </div>
        <h1 className="mt-3 text-4xl font-medium tracking-tight text-neutral-950 sm:text-5xl">
          Lucas Axel Hess
        </h1>
        <p className="mt-3 text-lg text-neutral-600">{text.role}</p>
      </header>

      <p className="mt-10 text-[15px] leading-7 text-neutral-800">{text.intro}</p>

      <ul className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:gap-6">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <section className="mt-16">
        <h2 className="text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">
          {text.stackLabel}
        </h2>
        <p className="mt-4 text-[15px] leading-7 text-neutral-800">{text.stack}</p>
      </section>

      <section className="mt-14">
        <h2 className="text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">
          {text.aiLabel}
        </h2>
        <ul className="mt-4 divide-y divide-neutral-200">
          {text.ai.map((item) => (
            <li key={item.title} className="py-5">
              <p className="text-[15px] text-neutral-950">{item.title}</p>
              <p className="mt-1 text-sm leading-6 text-neutral-600">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">
          {text.projectsLabel}
        </h2>
        <ul className="mt-4 divide-y divide-neutral-200">
          {text.projects.map((project) => (
            <li key={project.href} className="py-5">
              <a
                href={project.href}
                className="text-[15px] text-neutral-950 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-950"
              >
                {project.name}
              </a>
              <p className="mt-1 text-sm leading-6 text-neutral-600">{project.detail}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
