import type { Metadata } from "next";
import { Mail, Linkedin, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact — Lucas Danet",
  description:
    "Contactez Lucas Danet, actuaire spécialisé en complémentaire santé.",
};

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "lucas@lucasdanet.fr",
    href: "mailto:lucas@lucasdanet.fr",
    color: "violet",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/lucasdanet",
    href: "https://linkedin.com/in/lucasdanet",
    color: "cyan",
  },
  {
    icon: MapPin,
    label: "Localisation",
    value: "France",
    href: null,
    color: "violet",
  },
  {
    icon: Clock,
    label: "Disponibilité",
    value: "À définir",
    href: null,
    color: "cyan",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-20 bg-grid overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-600/8 blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-violet-400 text-sm font-mono uppercase tracking-widest mb-3">
            Contact
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Entrons en <span className="gradient-text">contact</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
            Vous avez un projet d&apos;analyse, une question sur la sinistralité
            santé ou souhaitez collaborer ? Je vous répondrai dans les plus
            brefs délais.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Left: Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-lg font-semibold text-white mb-4">
                  Coordonnées
                </h2>
                <div className="space-y-3">
                  {contactInfo.map((info) => {
                    const Icon = info.icon;
                    const isViolet = info.color === "violet";
                    const content = (
                      <div
                        className={`flex items-center gap-3 p-3 rounded-xl border border-white/5 bg-dark-100/60 ${
                          info.href ? "hover:border-violet-500/30 transition-colors" : ""
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            isViolet ? "bg-violet-500/20" : "bg-cyan-500/20"
                          }`}
                        >
                          <Icon
                            size={16}
                            className={isViolet ? "text-violet-400" : "text-cyan-400"}
                          />
                        </div>
                        <div>
                          <div className="text-xs text-slate-600 mb-0.5">
                            {info.label}
                          </div>
                          <div
                            className={`text-sm ${
                              info.href
                                ? isViolet
                                  ? "text-violet-300"
                                  : "text-cyan-300"
                                : "text-slate-300"
                            }`}
                          >
                            {info.value}
                          </div>
                        </div>
                      </div>
                    );
                    return info.href ? (
                      <a
                        key={info.label}
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={info.label}>{content}</div>
                    );
                  })}
                </div>
              </div>

              {/* Topics */}
              <div>
                <h2 className="text-lg font-semibold text-white mb-4">
                  Sujets de prédilection
                </h2>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Sinistralité S/P",
                    "Provisions IBNR",
                    "Triangles Chain-Ladder",
                    "Projections P/C",
                    "Tarification",
                    "Mutuelles",
                    "Prévoyance",
                    "Analyse de portefeuille",
                    "Stress-tests",
                  ].map((topic) => (
                    <span
                      key={topic}
                      className="text-xs px-2.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/15 text-violet-300 font-mono"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <h2 className="text-lg font-semibold text-white mb-6">
                Envoyer un message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
