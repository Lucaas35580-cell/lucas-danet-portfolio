"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type Status = "idle" | "sending" | "success" | "error";

const subjects = [
  "Analyse de sinistralité",
  "Calcul de provisions IBNR",
  "Projection P/C pluriannuelle",
  "Tarification",
  "Collaboration / Mission",
  "Question sur une analyse",
  "Autre",
];

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<Status>("idle");

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = "Le nom est requis.";
    if (!form.email.trim()) {
      newErrors.email = "L'email est requis.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Format d'email invalide.";
    }
    if (!form.subject) newErrors.subject = "Veuillez sélectionner un sujet.";
    if (!form.message.trim()) {
      newErrors.message = "Le message est requis.";
    } else if (form.message.trim().length < 20) {
      newErrors.message = "Message trop court (min. 20 caractères).";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");

    // Simulation d'envoi — à remplacer par votre API route / Resend / Nodemailer
    await new Promise((r) => setTimeout(r, 1500));

    // Pour une vraie intégration, décommentez et adaptez :
    // const res = await fetch("/api/contact", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(form),
    // });
    // if (!res.ok) { setStatus("error"); return; }

    setStatus("success");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 text-center">
        <CheckCircle2 size={48} className="text-cyan-400 mb-4" />
        <h3 className="text-lg font-semibold text-white mb-2">
          Message envoyé !
        </h3>
        <p className="text-slate-400 text-sm mb-6 max-w-sm">
          Merci pour votre message. Je vous répondrai dans les plus brefs
          délais.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm text-violet-400 hover:underline"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  const inputBase =
    "w-full px-4 py-3 rounded-xl bg-dark-200/80 border text-slate-200 placeholder-slate-600 text-sm focus:outline-none focus:ring-2 transition-all duration-200";
  const inputNormal = `${inputBase} border-white/8 focus:border-violet-500/50 focus:ring-violet-500/20`;
  const inputError = `${inputBase} border-red-500/40 focus:border-red-500/60 focus:ring-red-500/20`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Nom *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Votre nom"
            className={errors.name ? inputError : inputNormal}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle size={11} /> {errors.name}
            </p>
          )}
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="vous@exemple.fr"
            className={errors.email ? inputError : inputNormal}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle size={11} /> {errors.email}
            </p>
          )}
        </div>
      </div>

      {/* Subject */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1.5">
          Sujet *
        </label>
        <select
          name="subject"
          value={form.subject}
          onChange={handleChange}
          className={`${errors.subject ? inputError : inputNormal} appearance-none cursor-pointer`}
        >
          <option value="" disabled>
            Sélectionnez un sujet…
          </option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.subject && (
          <p className="mt-1 text-xs text-red-400 flex items-center gap-1">
            <AlertCircle size={11} /> {errors.subject}
          </p>
        )}
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs font-medium text-slate-400 mb-1.5">
          Message *
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={6}
          placeholder="Décrivez votre projet ou votre question…"
          className={`${errors.message ? inputError : inputNormal} resize-none`}
        />
        <div className="flex items-center justify-between mt-1">
          {errors.message ? (
            <p className="text-xs text-red-400 flex items-center gap-1">
              <AlertCircle size={11} /> {errors.message}
            </p>
          ) : (
            <span />
          )}
          <span className="text-xs text-slate-600 ml-auto">
            {form.message.length} / 1000
          </span>
        </div>
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
          <AlertCircle size={16} />
          Une erreur est survenue. Veuillez réessayer ou m&apos;écrire directement.
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-medium text-sm hover:from-violet-500 hover:to-cyan-500 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 glow-violet"
      >
        {status === "sending" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Envoi en cours…
          </>
        ) : (
          <>
            <Send size={18} />
            Envoyer le message
          </>
        )}
      </button>

      <p className="text-xs text-slate-600 text-center">
        * Champs obligatoires. Vos données ne seront pas partagées.
      </p>
    </form>
  );
}
