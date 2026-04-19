import type { Metadata } from "next";
import Link from "next/link";
import {
  GraduationCap,
  Briefcase,
  Award,
  ArrowRight,
  Code2,
  BookOpen,
  Database,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "À propos — Lucas Danet",
  description:
    "Parcours et expertise de Lucas Danet, actuaire spécialisé en complémentaire santé.",
};

const timeline = [
  {
    year: "2024 – présent",
    type: "work",
    title: "Actuaire Complémentaire Santé",
    org: "À préciser",
    description:
      "Analyses de sinistralité, calcul de provisions IBNR, projections P/C pluriannuelles et construction de bases techniques de tarification.",
  },
  {
    year: "2022 – 2024",
    type: "work",
    title: "Actuaire Junior",
    org: "À préciser",
    description:
      "Développement de modèles actuariels, suivi des ratios S/P, contribution aux travaux de clôture comptable.",
  },
  {
    year: "2019 – 2022",
    type: "education",
    title: "Master Actuariat",
    org: "À préciser",
    description:
      "Formation aux mathématiques actuarielles, statistiques, finance et droit des assurances.",
  },
];

const skills = [
  {
    category: "Actuariat Santé",
    icon: TrendingUp,
    color: "violet",
    items: [
      "Analyse sinistralité S/P",
      "Provisions IBNR / RBNS",
      "Triangles Chain-Ladder",
      "Projections P/C pluriannuelles",
      "Tarification GLM",
      "Stress-tests réglementaires",
    ],
  },
  {
    category: "Outils & Langages",
    icon: Code2,
    color: "cyan",
    items: ["R / R Shiny", "Python", "SAS", "Excel / VBA", "SQL", "Power BI"],
  },
  {
    category: "Domaines Techniques",
    icon: Database,
    color: "violet",
    items: [
      "Complémentaire santé",
      "Mutuelles (Livre II)",
      "Institutions de prévoyance",
      "Contrats collectifs / individuels",
      "Réglementation ANC / ACPR",
      "Solvabilité II",
    ],
  },
  {
    category: "Compétences Transverses",
    icon: BookOpen,
    color: "cyan",
    items: [
      "Rédaction de rapports",
      "Présentation aux instances",
      "Gestion de projet",
      "Veille réglementaire",
      "Data visualisation",
      "Automatisation",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-20 bg-grid overflow-hidden">
        <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-violet-600/8 blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-violet-400 text-sm font-mono uppercase tracking-widest mb-3">
            À propos
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Parcours &{" "}
            <span className="gradient-text">Expertise</span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl">
            Actuaire spécialisé en complémentaire santé, j&apos;accompagne les
            mutuelles et institutions de prévoyance dans leurs travaux
            quantitatifs : du suivi de sinistralité à la construction de bases
            techniques de tarification.
          </p>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Avatar placeholder */}
            <div className="lg:col-span-1 flex flex-col items-center lg:items-start gap-4">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-violet-600/30 to-cyan-600/30 border border-violet-500/20 flex items-center justify-center glow-violet">
                <span className="text-4xl font-bold gradient-text">LD</span>
              </div>
              <div className="text-center lg:text-left space-y-1">
                <div className="text-white font-semibold text-lg">Lucas Danet</div>
                <div className="text-violet-400 text-sm">Actuaire IABE</div>
                <div className="text-slate-500 text-sm">France</div>
              </div>
              <div className="flex gap-3">
                <a
                  href="mailto:lucas@lucasdanet.fr"
                  className="px-4 py-2 rounded-lg bg-violet-500/20 border border-violet-500/30 text-violet-300 text-sm hover:bg-violet-500/30 transition-colors"
                >
                  Email
                </a>
                <a
                  href="https://linkedin.com/in/lucasdanet"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 text-sm hover:bg-cyan-500/30 transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Bio text */}
            <div className="lg:col-span-2 space-y-4 text-slate-400 leading-relaxed">
              <p>
                Actuaire diplômé spécialisé en assurance maladie complémentaire,
                j&apos;interviens principalement sur des sujets de{" "}
                <span className="text-slate-200">sinistralité</span>, de{" "}
                <span className="text-slate-200">provisions techniques</span> et
                de{" "}
                <span className="text-slate-200">tarification</span> pour des
                organismes complémentaires : mutuelles du Livre II, institutions
                de prévoyance, sociétés d&apos;assurance.
              </p>
              <p>
                Mes travaux couvrent la production d&apos;analyses de ratio S/P
                avec décomposition fréquence/coût, l&apos;élaboration de
                triangles de développement et le calcul d&apos;IBNR selon les
                méthodes actuarielles reconnues (Chain-Ladder, Bornhuetter-Ferguson).
              </p>
              <p>
                Je produis également des projections pluriannuelles
                Produit/Charge avec construction de scénarios et stress-tests,
                ainsi que des bases techniques pour la tarification de contrats
                collectifs et individuels santé.
              </p>
              <p>
                Ce site rassemble mes analyses et réflexions sur l&apos;actuariat
                santé. N&apos;hésitez pas à me{" "}
                <Link href="/contact" className="text-violet-400 hover:underline">
                  contacter
                </Link>{" "}
                pour échanger.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section className="py-16 bg-dark-200/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-10">Compétences</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((skill) => {
              const Icon = skill.icon;
              const isViolet = skill.color === "violet";
              return (
                <div
                  key={skill.category}
                  className="p-6 rounded-2xl border border-white/5 bg-dark-100/60"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        isViolet ? "bg-violet-500/20" : "bg-cyan-500/20"
                      }`}
                    >
                      <Icon
                        size={18}
                        className={isViolet ? "text-violet-400" : "text-cyan-400"}
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-slate-200">
                      {skill.category}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/8 text-slate-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-10">Parcours</h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-cyan-500/30 to-transparent" />
            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-8 flex items-start justify-center pt-1">
                    <div
                      className={`w-8 h-8 rounded-full border-2 flex items-center justify-center z-10 ${
                        item.type === "work"
                          ? "border-violet-500 bg-violet-500/20"
                          : "border-cyan-500 bg-cyan-500/20"
                      }`}
                    >
                      {item.type === "work" ? (
                        <Briefcase size={14} className="text-violet-400" />
                      ) : (
                        <GraduationCap size={14} className="text-cyan-400" />
                      )}
                    </div>
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="text-xs font-mono text-slate-500 mb-1">
                      {item.year}
                    </div>
                    <h3 className="text-base font-semibold text-white mb-0.5">
                      {item.title}
                    </h3>
                    <div
                      className={`text-sm font-medium mb-2 ${
                        item.type === "work"
                          ? "text-violet-400"
                          : "text-cyan-400"
                      }`}
                    >
                      {item.org}
                    </div>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-dark-200/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-900/20 to-cyan-900/10 text-center">
            <Award size={32} className="text-violet-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-3">
              Vous cherchez un regard actuariel expert ?
            </h2>
            <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">
              Que ce soit pour une mission ponctuelle ou un accompagnement
              régulier, discutons de votre projet.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-medium hover:from-violet-500 hover:to-cyan-500 transition-all duration-200"
            >
              Me contacter <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
