import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, Code2, Briefcase, Mail, MessageSquare } from 'lucide-react'
import { SOCIAL_LINKS } from '../data'

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('sending')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json() as { success?: boolean; error?: string }

      if (!res.ok || !data.success) {
        setErrorMsg(data.error ?? 'Error al enviar. Intenta de nuevo.')
        setStatus('error')
        return
      }

      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setErrorMsg('No se pudo conectar. Verifica tu conexión.')
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-white/[0.03] border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/60 focus:bg-white/5 transition-all duration-200'

  return (
    <section id="contact" className="py-28 px-6 relative">
      <div className="absolute right-0 bottom-0 w-80 h-80 bg-cyan-500/6 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-96 h-1 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase gradient-text">
            Contacto
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-white">
            ¿Tienes un proyecto?
            <br />
            <span className="gradient-text">Hablemos</span>
          </h2>
          <p className="text-slate-400 mt-3 max-w-xl">
            Estoy disponible para proyectos freelance, consultoría técnica y
            colaboraciones. Respondo en menos de 24h.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-500 mb-1.5 font-medium">Nombre</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Tu nombre"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1.5 font-medium">Email</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="tu@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-500 mb-1.5 font-medium">Mensaje</label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder="Cuéntame sobre tu proyecto..."
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-violet-600 to-cyan-500 hover:from-violet-500 hover:to-cyan-400 text-white shadow-lg shadow-violet-500/20 hover:shadow-violet-500/35 transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : status === 'sent' ? (
                    <>✓ Mensaje enviado — te respondo pronto</>
                  ) : (
                    <>
                      <Send size={15} />
                      Enviar mensaje
                    </>
                  )}
                </button>

                {status === 'error' && (
                  <p className="text-sm text-red-400 flex items-center gap-2">
                    <span>⚠</span> {errorMsg}
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="underline hover:text-red-300 transition-colors"
                    >
                      Reintentar
                    </button>
                  </p>
                )}
              </div>
            </form>
          </motion.div>

          {/* Info sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 space-y-5"
          >
            {/* Direct contact */}
            <div className="glass rounded-2xl p-5 gradient-border space-y-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-300">
                <MessageSquare size={15} className="text-violet-400" />
                Contacto directo
              </div>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                  <Mail size={14} />
                </div>
                {SOCIAL_LINKS.email}
              </a>
            </div>

            {/* Social links */}
            <div className="glass rounded-2xl p-5 gradient-border space-y-4">
              <p className="text-sm font-medium text-slate-300">Redes</p>
              {[
                { icon: Code2, label: 'GitHub', href: SOCIAL_LINKS.github, handle: '@mateozulu' },
                { icon: Briefcase, label: 'LinkedIn', href: SOCIAL_LINKS.linkedin, handle: 'Mateo Zulu' },
              ].map(({ icon: Icon, label, href, handle }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-slate-400 hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
                    <Icon size={14} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">{label}</p>
                    <p>{handle}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability badge */}
            <div className="glass rounded-2xl p-5 gradient-border">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-medium text-white">Disponible</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Aceptando proyectos para Q2–Q3 2026. Trabajo con clientes de
                Colombia, LATAM y mercado internacional.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
