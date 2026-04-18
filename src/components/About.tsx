import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Coffee, Code2, Rocket } from 'lucide-react'
import avatar from '../assets/avatar.jpg'

const facts = [
  { icon: MapPin, text: 'Colombia 🇨🇴', sub: 'Trabajo remoto global' },
  { icon: Coffee, text: '+3 años', sub: 'Experiencia freelance' },
  { icon: Code2, text: 'Full-Stack', sub: 'Backend-first mindset' },
  { icon: Rocket, text: 'Serverless', sub: 'Cloudflare + FastAPI' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 px-6 relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-violet-600/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase gradient-text">
            Sobre mí
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-white">
            Construyo cosas que
            <br />
            <span className="gradient-text">importan y escalan</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: avatar + text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Avatar */}
            <div className="flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="w-20 h-20 rounded-2xl overflow-hidden gradient-border">
                  <img
                    src={avatar}
                    alt="Mateo Zuluaga"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-[#08080f] flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                </span>
              </div>
              <div>
                <p className="text-white font-semibold">Mateo Zuluaga</p>
                <p className="text-slate-500 text-sm">Desarrollador Full-Stack</p>
                <p className="text-emerald-400 text-xs mt-0.5">● Disponible ahora</p>
              </div>
            </div>

            {/* Bio */}
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                Soy desarrollador freelance colombiano con pasión por construir
                productos digitales de alta calidad. Me especializo en el stack
                moderno de Python/FastAPI para backend y React/TypeScript para
                frontend, con despliegue en infraestructuras serverless como
                Cloudflare Pages.
              </p>
              <p>
                Mi enfoque es pragmático: entender el problema del negocio primero,
                luego elegir la tecnología correcta. Código limpio que funciona en
                producción desde el día uno.
              </p>
              <p>
                Cuando no estoy programando, estoy explorando nuevas arquitecturas
                o tomando café mientras leo sobre sistemas distribuidos.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors group"
            >
              Trabajemos juntos
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </a>
          </motion.div>

          {/* Right: fact cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {facts.map(({ icon: Icon, text, sub }, i) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="glass rounded-2xl p-5 gradient-border hover:bg-white/5 transition-colors duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-600/30 to-cyan-500/20 flex items-center justify-center mb-3">
                  <Icon size={18} className="text-violet-400" />
                </div>
                <p className="text-white font-semibold text-sm">{text}</p>
                <p className="text-slate-500 text-xs mt-0.5">{sub}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
