import Link from "next/link";
import {
  ArrowRight,
  TrendingUp,
  Shield,
  BarChart3,
  Calculator,
  ChevronRight,
  Mail,
  Linkedin,
  FileText,
  Calendar,
  Tag,
} from "lucide-react";

const domains = [
  {
    icon: TrendingUp,
    title: "Sinistralité",
    color: "violet",
    keywords: ["S/P mensuel", "Fréquence / coût moyen", "Saisonnalité", "Dérive tendancielle"],
    description:
      "Suivi et analyse des ratios S/P, décomposition fréquence-coût, détection des dérives et alertes précoces sur portefeuilles santé.",
  },
  {
    icon: Shield,
    title: "Provisions",
    color: "cyan",
    keywords: ["IBNR", "Triangles de développement", "Chain-Ladder", "Run-off"],
    description:
      "Estimation des provisions pour sinistres à payer via triangles de développement et méthode Chain-Ladder, avec analyse de sensibilité.",
  },
  {
    icon: BarChart3,
    title: "Projections",
    color: "violet",
    keywords: ["P/C pluriannuel", "Scénarios", "Stress-tests", "Cash-flows"],
    description:
      "Modélisation du Produit / Charge sur horizons pluriannuels, construction de scénarios et stress-tests réglementaires.",
  },
  {
    icon: Calculator,
    title: "Tarification",
    color: "cyan",
    keywords: ["Bases techniques", "GLM", "Segmentation", "Chargements"],
    description:
      "Construction des bases techniques, modèles GLM de tarification, segmentation des risques et calcul des chargements de gestion.",
  },
];

const recentAnalyses: {
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  slug: string;
}[] = [];

export default function HomePage() {
  return (
    <div className="relative">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center bg-grid overflow-hidden">
        {/* Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-3xl animate-pulse-slow pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: "1.5s" }} />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-sm mb-8 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Actuaire · Complémentaire Santé
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
            Lucas{" "}
            <span className="gradient-text text-glow-violet">Danet</span>
          </h1>

          <p className="text-xl sm:text-2xl text-slate-400 mb-4 animate-slide-up delay-100">
            Analyses actuarielles pour{" "}
            <span className="text-cyan-400 font-medium">mutuelles</span> et{" "}
            <span className="text-violet-400 font-medium">
              institutions de prévoyance
            </span>
          </p>

          <p className="max-w-2xl mx-auto text-slate-500 text-base leading-relaxed mb-10 animate-slide-up delay-200">
            Spécialisé en complémentaire santé, je produis des analyses de
            sinistralité, des calculs de provisions IBNR, des projections
            pluriannuelles P/C et des modèles de tarification adaptés aux
            organismes d&apos;assurance maladie complémentaire.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-300">
            <Link
              href="/analyses"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-medium hover:from-violet-500 hover:to-cyan-500 transition-all duration-200 glow-violet"
            >
              Voir les analyses
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-slate-300 hover:border-violet-500/50 hover:text-white hover:bg-violet-500/5 transition-all duration-200"
            >
              À propos
              <ChevronRight size={18} />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4 animate-slide-up delay-400">
            {[
              { value: "S/P", label: "Ratio sinistres/primes" },
              { value: "IBNR", label: "Provisions techniques" },
              { value: "P/C", label: "Projections pluriannuelles" },
              { value: "GLM", label: "Modèles tarifaires" },
            ].map((stat) => (
              <div
                key={stat.value}
                className="p-4 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm"
              >
                <div className="text-2xl font-bold font-mono gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOMAINES ── */}
      <section className="py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-violet-400 text-sm font-mono uppercase tracking-widest mb-3">
              Expertise
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              4 domaines d&apos;analyse
            </h2>
            <p className="text-slate-500 max-w-xl mx-auto">
              Une approche quantitative rigoureuse couvrant l&apos;ensemble du
              cycle actuariel en complémentaire santé.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {domains.map((domain, i) => {
              const Icon = domain.icon;
              const isViolet = domain.color === "violet";
              return (
                <div
                  key={domain.title}
                  className="group card-hover p-6 rounded-2xl border border-white/5 bg-dark-100/60 backdrop-blur-sm hover:border-violet-500/30"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      isViolet
                        ? "bg-violet-500/20 group-hover:bg-violet-500/30"
                        : "bg-cyan-500/20 group-hover:bg-cyan-500/30"
                    } transition-colors`}
                  >
                    <Icon
                      size={24}
                      className={
                        isViolet ? "text-violet-400" : "text-cyan-400"
                      }
                    />
                  </div>

                  <h3 className="text-lg font-semibold text-white mb-2">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">
                    {domain.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {domain.keywords.map((kw) => (
                      <span
                        key={kw}
                        className={`text-xs px-2.5 py-1 rounded-full font-mono ${
                          isViolet
                            ? "bg-violet-500/10 text-violet-300 border border-violet-500/20"
                            : "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                        }`}
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── ANALYSES RÉCENTES ── */}
      <section className="py-24 bg-dark-200/30 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-cyan-400 text-sm font-mono uppercase tracking-widest mb-3">
                Publications
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Analyses récentes
              </h2>
            </div>
            <Link
              href="/analyses"
              className="hidden sm:flex items-center gap-2 text-sm text-slate-400 hover:text-violet-400 transition-colors"
            >
              Toutes les analyses
              <ArrowRight size={16} />
            </Link>
          </div>

          {recentAnalyses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 border border-dashed border-white/10 rounded-2xl text-center">
              <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-4">
                <FileText size={28} className="text-violet-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-300 mb-2">
                Analyses à venir
              </h3>
              <p className="text-slate-600 text-sm max-w-sm">
                Les premières analyses seront publiées prochainement.
                Revenez bientôt ou{" "}
                <Link href="/contact" className="text-violet-400 hover:underline">
                  contactez-moi
                </Link>{" "}
                pour en savoir plus.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentAnalyses.map((article) => (
                <Link
                  key={article.slug}
                  href={`/analyses/${article.slug}`}
                  className="group card-hover p-6 rounded-2xl border border-white/5 bg-dark-100/60 backdrop-blur-sm hover:border-violet-500/30"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Calendar size={12} />
                      {article.date}
                    </span>
                    <span className="text-slate-700">·</span>
                    <span className="flex items-center gap-1 text-xs text-violet-400">
                      <Tag size={12} />
                      {article.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Lire l&apos;analyse <ArrowRight size={12} />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CONTACT BAR ── */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/20 to-cyan-900/20" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent to-violet-500/50" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Vous avez un projet d&apos;analyse ?
          </h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Discutons de vos besoins en sinistralité, provisions ou tarification
            complémentaire santé.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:lucas@lucasdanet.fr"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-medium hover:from-violet-500 hover:to-cyan-500 transition-all duration-200 glow-violet"
            >
              <Mail size={18} />
              lucas@lucasdanet.fr
            </a>
            <a
              href="https://linkedin.com/in/lucasdanet"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-slate-300 hover:border-cyan-500/50 hover:text-white hover:bg-cyan-500/5 transition-all duration-200"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
