import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SKILLS } from '../data'

function SkillBar({ name, level, index }: { name: string; level: number; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-300 font-medium">{name}</span>
        <span className="text-xs text-slate-500">{level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 0.9, delay: 0.1 + index * 0.07, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-28 px-6 relative">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-96 h-1 bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      <div className="absolute left-0 bottom-1/3 w-56 h-56 bg-violet-600/6 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase gradient-text">
            Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-white">
            Tecnologías que domino
          </h2>
          <p className="text-slate-400 mt-3 max-w-xl">
            Stack moderno orientado a rendimiento, mantenibilidad y despliegues ágiles.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILLS.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 + gi * 0.12 }}
              className="glass rounded-2xl p-6 gradient-border"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-6 rounded-full bg-gradient-to-b from-violet-500 to-cyan-400" />
                <h3 className="text-white font-semibold">{group.category}</h3>
              </div>
              <div className="space-y-4">
                {group.items.map((skill, si) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} index={si} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {['Git', 'Agile', 'TDD', 'REST', 'GraphQL', 'WebSockets', 'Nginx', 'Pydantic', 'SQLAlchemy'].map(
            (tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full glass text-xs text-slate-400 border border-white/5 hover:border-violet-500/40 hover:text-slate-300 transition-all duration-200"
              >
                {tech}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  )
}
