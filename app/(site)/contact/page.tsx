import type { Metadata } from "next";
import ContactForm from "./ContactForm";
import ParticlesBg from "@/components/backgrounds/Particles";
import TiltedCard from "@/components/ui/TiltedCard";
import Image from "next/image";
import { motion } from "framer-motion";
export const metadata: Metadata = {
  title: "Contact • Wave Agency",
  description: "Parlez-nous de votre projet : réponse en 24h. Devis gratuit, sites modernes et performants en React/Next.js.",
};
export default function ContactPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Particles background animates behind the content for a dynamic feel */}
      <ParticlesBg />
      <div className="container relative z-10 py-24">
        {/* Animated heading: fades and slides in on scroll */}
        <motion.h1
          className="text-center text-3xl md:text-4xl font-playfair font-bold text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="italic text-brand-400 text-4xl md:text-5xl">Contactez‑nous</span>
        </motion.h1>
        <motion.p
          className="mt-3 mx-auto max-w-2xl text-center text-zinc-300 italic"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Parlez‑nous de votre projet et recevez une réponse en moins de 24 heures.
        </motion.p>
        {/* Contact form card with gradient‑blinds background */}
        <motion.div
          className="mx-auto mt-12 max-w-xl relative"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Background gradient blinds behind the card */}
          <div className="absolute inset-0 rounded-3xl overflow-hidden -z-10">
            <Image src="/backgrounds/gradient-blinds.png" alt="" fill className="object-cover" />
          </div>
          {/* Wrap the form inside a TiltedCard to give it a premium glass look and interactive tilt */}
          <TiltedCard className="p-8 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md">
            <ContactForm />
          </TiltedCard>
        </motion.div>
        <motion.section
          className="mt-12 text-center text-sm text-zinc-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p>
            Ou contactez‑nous directement&nbsp;:
            {' '}<a className="underline" href="mailto:waveagency.booking@gmail.com">waveagency.booking@gmail.com</a> •{' '}
            <a className="underline" href="https://wa.me/33744266719">WhatsApp</a>
          </p>
        </motion.section>
      </div>
    </main>
  );
}
