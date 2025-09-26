"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

/**
 * Carte d’équipe avec effet flip.  Au survol ou au toucher, la carte
 * pivote en 3D pour révéler la biographie du collaborateur.  Cette
 * approche apporte une micro‑interaction ludique et incite
 * l’utilisateur à découvrir davantage l’équipe.
 */
export default function FlippableTeamCard({
  name,
  role,
  bio,
}: {
  name: string;
  role: string;
  bio: string;
}) {
  // État local pour savoir si la carte est retournée.
  const [flipped, setFlipped] = useState(false);
  // Lettre initiale pour la vignette.
  const initial = name.charAt(0).toUpperCase();
  return (
    <div
      className="relative h-full w-full"
      // Utilisation de perspective pour créer l’illusion 3D.  Tailwind
      // ne propose pas nativement de classe, nous appliquons donc le
      // style directement.
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      <div
        className={
          "relative h-full w-full transition-transform duration-700"
        }
        // Préserve la profondeur des enfants lors de la rotation.
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Face avant de la carte */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md"
          // Désactive l’affichage du dos lorsque l’avant est visible.
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* Halo d’arrière‑plan */}
          <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/30 via-brand-400/15 to-brand-700/30 opacity-50 blur-lg transition-opacity duration-500 group-hover:opacity-90" />
          {/* Badge avec l’initiale */}
          <span className="absolute top-4 left-4 flex h-9 w-9 items-center justify-center rounded-full bg-brand-500/20 text-brand-200 font-playfair font-bold text-lg backdrop-blur-sm">
            {initial}
          </span>
          {/* Icône décorative */}
          <Sparkles className="absolute top-4 right-4 h-6 w-6 text-brand-500/40" />
          <div className="flex flex-col items-center gap-3 mt-8">
            <h3 className="text-xl md:text-2xl font-playfair font-semibold text-white">
              {name}
            </h3>
            <p className="text-sm md:text-base text-zinc-300 italic">{role}</p>
          </div>
          <div className="mt-6 flex justify-center gap-3">
            <div className="rounded-full bg-brand-500/20 px-3 py-1 text-xs text-brand-200 italic backdrop-blur-sm">
              Créatif &amp; réactif
            </div>
            <a
              href="/contact"
              className="rounded-full bg-brand-500/30 px-3 py-1 text-xs text-brand-100 font-semibold backdrop-blur-sm transition-colors duration-300 hover:bg-brand-500/50"
            >
              Contactez‑nous
            </a>
          </div>
        </div>
        {/* Face arrière de la carte */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur-md text-center"
          // La face arrière est déjà pivotée pour qu’elle apparaisse à
          // l’envers lorsque l’élément parent est à 0°, puis se retrouve à
          // l’endroit lorsqu’on pivote de 180°.
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <h3 className="text-xl md:text-2xl font-playfair font-semibold text-white">
            {name}
          </h3>
          <p className="mt-1 text-sm md:text-base text-brand-300 italic">{role}</p>
          <p className="mt-4 text-sm md:text-base text-zinc-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: bio }} />
          <a
            href="/contact"
            className="mt-5 inline-block rounded-full bg-brand-500/30 px-3 py-1 text-xs text-brand-100 font-semibold backdrop-blur-sm transition-colors duration-300 hover:bg-brand-500/50"
          >
            Discuter
          </a>
        </div>
      </div>
    </div>
  );
}