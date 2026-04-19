import type { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  Search,
  Tag,
  Calendar,
  ArrowRight,
  TrendingUp,
  Shield,
  BarChart3,
  Calculator,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Analyses — Lucas Danet",
  description:
    "Analyses actuarielles en complémentaire santé : sinistralité, provisions IBNR, projections P/C et tarification.",
};

const categories = [
  { label: "Tous", value: "all", icon: FileText },
  { label: "Sinistralité", value: "sinistralite", icon: TrendingUp },
  { label: "Provisions", value: "provisions", icon: Shield },
  { label: "Projections", value: "projections", icon: BarChart3 },
  { label: "Tarification", value: "tarification", icon: Calculator },
];

// Articles — à remplir au fil des publications
const articles: {
  title: string;
  date: string;
  category: string;
  tag: string;
  excerpt: string;
  slug: string;
  readTime: string;
}[] = [
  // Exemple (décommenter et adapter) :
  // {
  //   title: "Décomposition fréquence/coût en complémentaire santé : méthode et pièges",
  //   date: "15 janv. 2025",
  //   category: "sinistralite",
  //   tag: "Sinistralité",
  //   excerpt: "Comment isoler l'effet fréquence et l'effet coût moyen dans l'évolution du ratio S/P ? Méthodologie et cas pratique sur un portefeuille individuel.",
  //   slug: "decomposition-frequence-cout",
  //   readTime: "8 min",
  // },
];

export default function AnalysesPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-20 bg-grid overflow-hidden">
        <div className="absolute bottom-0 left-1/3 w-96 h-48 rounded-full bg-cyan-600/8 blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-cyan-400 text-sm font-mono uppercase tracking-widest mb-3">
            Publications
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Analyses <span className="gradient-text">actuarielles</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl leading-relaxed">
            Articles techniques sur la sinistralité santé, les provisions
            techniques, les projections pluriannuelles et la tarification en
            complémentaire santé.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-30 bg-dark/80 backdrop-blur-md border-b border-white/5 py-4">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.value === "all";
              return (
                <button
                  key={cat.value}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                    isActive
                      ? "bg-violet-500/20 border border-violet-500/30 text-violet-300"
                      : "text-slate-500 hover:text-slate-300 hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Icon size={14} />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {articles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-28 text-center">
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600/20 to-cyan-600/20 border border-violet-500/20 flex items-center justify-center">
                  <FileText size={32} className="text-violet-400" />
                </div>
                <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
                  <span className="text-cyan-400 text-xs font-bold">0</span>
                </div>
              </div>
              <h2 className="text-xl font-semibold text-slate-200 mb-2">
                Aucune analyse publiée pour l&apos;instant
              </h2>
              <p className="text-slate-500 text-sm max-w-md leading-relaxed mb-8">
                Les premières analyses sur la sinistralité en complémentaire
                santé, les méthodes IBNR et la tarification seront publiées
                prochainement. Revenez bientôt !
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {["Sinistralité S/P", "Triangles IBNR", "P/C pluriannuel", "Tarification GLM"].map(
                  (topic) => (
                    <span
                      key={topic}
                      className="text-xs px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 font-mono"
                    >
                      {topic}
                    </span>
                  )
                )}
              </div>
              <p className="mt-8 text-sm text-slate-600">
                Vous souhaitez être notifié ?{" "}
                <Link href="/contact" className="text-violet-400 hover:underline">
                  Contactez-moi
                </Link>
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/analyses/${article.slug}`}
                  className="group card-hover p-6 rounded-2xl border border-white/5 bg-dark-100/60 hover:border-violet-500/30"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {article.date}
                      </span>
                      <span>{article.readTime} de lecture</span>
                    </div>
                    <span className="flex items-center gap-1 text-xs text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2.5 py-0.5 rounded-full">
                      <Tag size={10} />
                      {article.tag}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2 group-hover:text-violet-300 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-500 line-clamp-3 leading-relaxed">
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

      {/* Contribution CTA */}
      <section className="py-16 bg-dark-200/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl border border-cyan-500/15 bg-gradient-to-br from-cyan-900/10 to-violet-900/10 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-white mb-2">
                Un sujet vous intéresse ?
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                Si vous souhaitez que j&apos;aborde un thème spécifique —
                méthodes IBNR, modélisation du S/P, segmentation tarifaire —
                n&apos;hésitez pas à me le suggérer.
              </p>
            </div>
            <Link
              href="/contact"
              className="flex-shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white text-sm font-medium hover:from-violet-500 hover:to-cyan-500 transition-all duration-200"
            >
              Suggérer un sujet <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
