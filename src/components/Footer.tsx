import { Code2, Briefcase, Mail, Heart } from 'lucide-react'
import { SOCIAL_LINKS, NAV_LINKS } from '../data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a href="#" className="text-lg font-semibold gradient-text">
              Mateo<span className="text-white/30">.</span>dev
            </a>
            <p className="text-xs text-slate-600 mt-1">
              Desarrollador Full-Stack · Colombia 🇨🇴
            </p>
          </div>

          {/* Nav */}
          <nav>
            <ul className="flex flex-wrap items-center justify-center gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-slate-500 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { icon: Code2, href: SOCIAL_LINKS.github, label: 'GitHub' },
              { icon: Briefcase, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${SOCIAL_LINKS.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/4 flex items-center justify-center gap-1 text-xs text-slate-700">
          <span>© {year} Mateo Zulu · Hecho con</span>
          <Heart size={11} className="text-violet-500 fill-violet-500" />
          <span>y mucho café</span>
        </div>
      </div>
    </footer>
  )
}
