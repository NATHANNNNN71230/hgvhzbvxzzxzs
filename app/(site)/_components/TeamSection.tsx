"use client";

// Remplace TeamCard par une version flippable pour offrir une expérience
// interactive et dévoiler la biographie de chaque membre au survol.
import FlippableTeamCard from "./FlippableTeamCard";
import { motion } from "framer-motion";
import ParticlesBg from "@/components/backgrounds/Particles";

/**
 * Section presenting the team with profile cards. Names and roles
 * can be adjusted in the array below. Images should be placed in
 * the public/team directory and referenced by their filenames.
 */
export default function TeamSection() {
  // Our team members are presented with unique Pixar‑style portraits to reflect
  // the diversity and creativity of the agency.  Images are stored in
  // public/team.  We avoid repeating the same placeholder and instead use
  // bespoke illustrations generated for each role.
  const team = [
    {
      name: "Nathan",
      role: "CEO & Dev Web / IA",
      bio:
        "Fondateur de Wave Agency, Nathan est développeur full‑stack et passionné d’intelligence artificielle. Il supervise la direction technique et accompagne nos clients dans leur transformation digitale.",
    },
    {
      name: "Yassin",
      role: "Expert Marketing & Graphisme",
      bio:
        "Responsable des campagnes marketing et de l’identité visuelle, Yassin conçoit des stratégies créatives et veille à la cohérence de la marque sur tous les supports.",
    },
    {
      name: "Ghais",
      role: "Responsable production visuelle / DA",
      bio:
        "À la tête de la production visuelle, Ghais dirige la direction artistique et garantit l’excellence des livrables, de la conception à la livraison.",
    },
    {
      name: "Tyno",
      role: "Photographe & Vidéaste",
      bio:
        "Photographe et vidéaste talentueux, Tyno capture l’essence de chaque projet et donne vie aux histoires de nos clients à travers des images et des vidéos immersives.",
    },
    {
      name: "Gérard",
      role: "Directeur artistique & graphiste",
      bio:
        "Fort de 20 ans d’expérience, Gérard crée des identités visuelles marquantes et guide les choix artistiques pour renforcer l’impact des marques.",
    },
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Animated particle background behind the team cards */}
      <ParticlesBg />
      <div className="container relative z-10">
        <h2 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white mb-8">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Notre</span>
          &nbsp;<span className="italic">équipe</span>
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-sm md:text-base text-zinc-300 italic">
          Des talents passionnés pour couvrir l’ensemble de vos besoins : création digitale, marketing, design, production et accompagnement technique.
        </p>
        {/* Use framer motion to stagger the entrance of each team card when
            the section scrolls into view.  Cards animate from a slight
            downward offset and increase opacity.  The viewport options ensure
            animations only run once. */}
        <motion.div
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              <FlippableTeamCard
                name={member.name}
                role={member.role}
                bio={member.bio}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}