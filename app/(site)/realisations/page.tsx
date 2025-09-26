"use client";
import { useState } from "react";
import { cases } from "@/lib/data/cases";
import CaseCard from "../_components/CaseCard";
import CTAButton from "../_components/CTAButton";

/**
 * Page des réalisations avec filtrage par catégorie.
 *
 * On extrait la première partie du champ `tag` (avant le séparateur "•")
 * pour déterminer des catégories uniques. L’utilisateur peut cliquer
 * sur une catégorie pour filtrer la liste des projets. La catégorie
 * "Tous" réinitialise le filtre.
 */
export default function RealisationsPage() {
  // Extraire la liste des catégories depuis les données
  const categoryList = Array.from(
    new Set(cases.map((c) => c.tag.split("•")[0].trim()))
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  // Filtrer les projets en fonction de la catégorie sélectionnée
  const filteredCases =
    selectedCategory === "Tous"
      ? cases
      : cases.filter(
          (c) => c.tag.split("•")[0].trim() === selectedCategory
        );
  return (
    <main className="container py-16">
      <h1 className="text-3xl md:text-4xl font-poppins font-bold text-white">
        Réalisations
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-300">
        Quelques projets récents. Études de cas détaillées sur demande.
      </p>
      {/* Barre de filtrage */}
      <div className="mt-6 flex flex-wrap gap-3">
        {["Tous", ...categoryList].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={
              "rounded-full px-4 py-2 text-sm transition-colors duration-200 " +
              (selectedCategory === cat
                ? "bg-brand-500 text-white"
                : "bg-white/10 text-zinc-300 hover:bg-white/20")
            }
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredCases.map((c) => (
          <CaseCard
            key={c.slug}
            title={c.title}
            tag={c.tag}
            img={c.cover}
            href={`/realisations/${c.slug}`}
          />
        ))}
      </div>
      <div className="mt-10">
        {/* Use CTAButton for consistent styling and tracking */}
        <CTAButton
          href="/contact"
          className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20"
        >
          Discuter de votre projet
        </CTAButton>
      </div>
    </main>
  );
}
