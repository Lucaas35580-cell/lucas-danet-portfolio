import Link from "next/link";
import { Activity, Mail, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-100/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center">
                <Activity size={16} className="text-white" />
              </div>
              <span className="font-semibold text-white">Lucas Danet</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Actuaire spécialisé en complémentaire santé. Analyses de
              sinistralité, provisions et tarification pour mutuelles et
              institutions de prévoyance.
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
              Navigation
            </h3>
            <nav className="flex flex-col gap-2">
              {[
                { href: "/", label: "Accueil" },
                { href: "/about", label: "À propos" },
                { href: "/analyses", label: "Analyses" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-500 hover:text-violet-400 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
              Contact
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:lucas@lucasdanet.fr"
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-cyan-400 transition-colors"
              >
                <Mail size={14} />
                lucas@lucasdanet.fr
              </a>
              <a
                href="https://linkedin.com/in/lucasdanet"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-500 hover:text-cyan-400 transition-colors"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Lucas Danet. Tous droits réservés.
          </p>
          <div className="flex items-center gap-1 text-xs text-slate-600">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse-slow" />
            Actuaire · Complémentaire Santé · France
          </div>
        </div>
      </div>
    </footer>
  );
}
