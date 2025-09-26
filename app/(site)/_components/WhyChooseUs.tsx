"use client";

import SpotlightCard from "@/components/ui/SpotlightCard";
import { motion } from "framer-motion";
import ParticlesBg from "@/components/backgrounds/Particles";
import { Layers, Brain, Sparkles } from "lucide-react";

/**
 * WhyChooseUs showcases the core reasons clients should choose Wave Agency.
 * It leverages the SpotlightCard component to create interactive cards
 * that respond to cursor movement with a subtle glow. Each card
 * emphasizes a key differentiator: performance & SEO, design &
 * expérience, et support & maintenance.
 */
export default function WhyChooseUs() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Particle background behind the why choose us section */}
      <ParticlesBg />
      <div className="container relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-white">
            <span className="italic text-brand-400 text-4xl md:text-5xl">Pourquoi</span>
            &nbsp;
            <span className="italic">nous choisir</span>
            <span> ?</span>
          </h2>
          <p className="mt-3 max-w-3xl mx-auto text-zinc-300 italic">
            Expertise globale, innovation permanente et créativité sans limites :
            voici ce qui nous distingue et fait la différence pour votre marque.
          </p>
        </motion.div>
        <motion.div
          className="mt-12 grid gap-6 md:grid-cols-3"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.2 } },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <SpotlightCard
              icon={Layers}
              title="Expertise 360°"
              description="Sites, branding, marketing, social, print, IA et événements : une prise en charge intégrale, du concept à la mise en ligne."
            />
          </motion.div>
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <SpotlightCard
              icon={Brain}
              title="Innovation & IA de pointe"
              description="Automatisations intelligentes, IA générative et chatbots pour propulser votre croissance."
            />
          </motion.div>
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } }}
          >
            <SpotlightCard
              icon={Sparkles}
              title="Créativité hors norme"
              description="Identité visuelle, photographie et organisation d’événements immersifs pour marquer durablement les esprits."
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}