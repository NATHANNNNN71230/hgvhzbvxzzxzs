"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, MessageCircle, AlertCircle } from "lucide-react";

/**
 * A refined contact form that incorporates icons, interactive styling
 * and subtle animations.  Each input field has a leading icon to
 * visualise its purpose.  The entire form animates into view when
 * scrolled into the viewport and the submit button scales on hover.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  // Vérifie les champs obligatoires et renvoie un objet d’erreurs.
  function validate() {
    const newErrors: typeof errors = {};
    if (name.trim().length < 2) {
      newErrors.name = "Veuillez entrer votre nom complet.";
    }
    // Simple vérification d’email : contient un @ et un domaine
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Adresse email invalide.";
    }
    if (message.trim().length < 10) {
      newErrors.message = "Merci de préciser votre demande (10 caractères minimum).";
    }
    return newErrors;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      e.preventDefault();
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    // Les données seront envoyées à formsubmit.co.  On déclenche l’événement
    // Plausible via onSubmit plutôt que via un attribut HTML.
    (window as any).plausible?.("Form_Contact_Submit");
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="grid gap-6"
      action="https://formsubmit.co/waveagency.booking@gmail.com"
      method="POST"
      onSubmit={handleSubmit}
    >
      {/* Champs cachés pour la configuration de FormSubmit */}
      <input type="hidden" name="_captcha" value="false" />
      <input type="hidden" name="_subject" value="Nouveau message depuis Wave Agency" />
      {/* Champ Nom */}
      <label className="relative">
        <User className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-400" />
        <input
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-2xl bg-white/5 pl-10 pr-3 py-3 text-white placeholder-zinc-500 outline-none ring-1 ring-white/10 focus:ring-brand-400/40"
          placeholder="Votre nom"
        />
        {errors.name && (
          <span className="mt-1 flex items-center gap-1 text-xs text-red-400">
            <AlertCircle className="h-4 w-4" /> {errors.name}
          </span>
        )}
      </label>
      {/* Champ Email */}
      <label className="relative">
        <Mail className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-400" />
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-2xl bg-white/5 pl-10 pr-3 py-3 text-white placeholder-zinc-500 outline-none ring-1 ring-white/10 focus:ring-brand-400/40"
          placeholder="vous@exemple.com"
        />
        {errors.email && (
          <span className="mt-1 flex items-center gap-1 text-xs text-red-400">
            <AlertCircle className="h-4 w-4" /> {errors.email}
          </span>
        )}
      </label>
      {/* Champ Téléphone */}
      <label className="relative">
        <Phone className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-400" />
        <input
          name="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full rounded-2xl bg-white/5 pl-10 pr-3 py-3 text-white placeholder-zinc-500 outline-none ring-1 ring-white/10 focus:ring-brand-400/40"
          placeholder="+33 …"
        />
      </label>
      {/* Champ Message */}
      <label className="relative">
        <MessageCircle className="pointer-events-none absolute left-3 top-5 h-5 w-5 text-brand-400" />
        <textarea
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="w-full rounded-2xl bg-white/5 pl-10 pr-3 py-3 text-white placeholder-zinc-500 outline-none ring-1 ring-white/10 focus:ring-brand-400/40 resize-none"
          placeholder="Parlez-nous de votre projet…"
        />
        {errors.message && (
          <span className="mt-1 flex items-center gap-1 text-xs text-red-400">
            <AlertCircle className="h-4 w-4" /> {errors.message}
          </span>
        )}
      </label>
      {/* Bouton d’envoi avec animation au survol.  Le bouton est désactivé
          si des erreurs sont présentes dans le formulaire. */}
      <motion.button
        type="submit"
        whileHover={{ scale: errors && Object.keys(errors).length === 0 ? 1.05 : 1.0 }}
        whileTap={{ scale: 0.97 }}
        disabled={Object.keys(errors).length > 0 || !name || !email || !message}
        className={`mt-2 inline-flex items-center justify-center rounded-2xl px-6 py-3 font-medium backdrop-blur-md transition-colors duration-300 ${
          Object.keys(errors).length > 0 || !name || !email || !message
            ? "bg-brand-500/30 text-zinc-400 cursor-not-allowed"
            : "bg-brand-500/70 text-white hover:bg-brand-500"
        }`}
      >
        Envoyer
      </motion.button>
    </motion.form>
  );
}
