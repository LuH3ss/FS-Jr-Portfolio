const links = [
  { href: "mailto:lucashess98@gmail.com", label: "lucashess98@gmail.com" },
  { href: "https://github.com/LuH3ss", label: "GitHub" },
  { href: "https://www.linkedin.com/in/lucas-axel-hess/", label: "LinkedIn" },
]

const projects = [
  {
    href: "https://lucashess.com.ar",
    name: "lucashess.com.ar",
    detail: "Sitio personal, desarrollado con React, Vite y Tailwind CSS.",
  },
  {
    href: "https://coach-vilma.vercel.app",
    name: "Dra. Vilma G. Duschak",
    detail: "Sitio de coaching ontológico profesional.",
  },
]

const aiWork = [
  {
    title: "Edición asistida",
    detail:
      "Servicio de mejora de textos técnicos con la API de Groq. El modelo actúa como editor y las respuestas se entregan en tiempo real, a medida que se generan.",
  },
  {
    title: "Agente de consultorio",
    detail:
      "Asistente para un consultorio oftalmológico. Conduce la conversación por WhatsApp, organiza la agenda, genera las planillas y prepara la impresión del día, de acuerdo con reglas de negocio definidas.",
  },
]

export default function ResumePage() {
  return (
    <article className="mx-auto min-h-screen max-w-2xl px-6 py-20 sm:py-28">
      <header>
        <p className="text-sm text-neutral-500">Buenos Aires</p>
        <h1 className="mt-3 text-4xl font-medium tracking-tight text-neutral-950 sm:text-5xl">
          Lucas Axel Hess
        </h1>
        <p className="mt-3 text-lg text-neutral-600">Desarrollador web fullstack junior</p>
      </header>

      <p className="mt-10 text-[15px] leading-7 text-neutral-800">
        Desarrollo interfaces y servicios con React, Next.js, TypeScript y Node.js. Integro inteligencia artificial en tareas concretas: edición asistida de textos y agentes que atienden turnos, mensajes y planillas.
      </p>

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
        <h2 className="text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">Stack</h2>
        <p className="mt-4 text-[15px] leading-7 text-neutral-800">
          React, Next.js, TypeScript, JavaScript, Node.js, Express, PostgreSQL y Python.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">
          Inteligencia artificial
        </h2>
        <ul className="mt-4 divide-y divide-neutral-200">
          {aiWork.map((item) => (
            <li key={item.title} className="py-5">
              <p className="text-[15px] text-neutral-950">{item.title}</p>
              <p className="mt-1 text-sm leading-6 text-neutral-600">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="text-xs font-medium tracking-[0.16em] text-neutral-500 uppercase">Proyectos</h2>
        <ul className="mt-4 divide-y divide-neutral-200">
          {projects.map((project) => (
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
