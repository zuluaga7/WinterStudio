import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Code2, Star } from 'lucide-react'
import { PROJECTS } from '../data'

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const isCyan = project.color === 'cyan'

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className={`relative glass rounded-2xl p-6 gradient-border hover:bg-white/[0.04] transition-all duration-300 group ${
        project.featured ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Glow accent */}
      <div
        className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
          isCyan ? 'bg-cyan-500/12' : 'bg-violet-500/12'
        }`}
      />

      {project.featured && (
        <div className="flex items-center gap-1.5 text-xs text-amber-400/80 mb-4">
          <Star size={12} className="fill-amber-400/60" />
          <span className="font-medium tracking-wide">Proyecto destacado</span>
        </div>
      )}

      <div className={`flex flex-col ${project.featured ? 'lg:flex-row lg:gap-10' : ''}`}>
        <div className="flex-1">
          {/* Gradient bar */}
          <div
            className={`w-8 h-1 rounded-full mb-4 ${
              isCyan
                ? 'bg-gradient-to-r from-cyan-400 to-violet-500'
                : 'bg-gradient-to-r from-violet-500 to-cyan-400'
            }`}
          />

          <h3 className="text-white font-bold text-xl mb-3 group-hover:gradient-text transition-all duration-300">
            {project.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-5">
            {project.description}
          </p>
        </div>

        <div className={`flex flex-col justify-between ${project.featured ? 'lg:w-64 lg:shrink-0' : ''}`}>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/8 text-xs text-slate-400 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-3">
            <a
              href={project.liveUrl}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
            >
              <ExternalLink size={13} />
              Ver demo
            </a>
            <a
              href={project.repoUrl}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors px-3 py-2 rounded-lg glass"
            >
              <Code2 size={13} />
              Código
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-28 px-6 relative">
      <div className="absolute right-0 top-1/3 w-72 h-72 bg-cyan-500/6 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase gradient-text">
            Proyectos
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-white">
            Lo que he construido
          </h2>
          <p className="text-slate-400 mt-3 max-w-xl">
            Proyectos reales en producción — desde plataformas multi-tienda hasta
            servicios de API escalables.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
