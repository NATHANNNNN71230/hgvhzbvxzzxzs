import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts } from "@/lib/data/blog";

type Params = { params: { slug: string } };

/**
 * Génère la liste des paramètres statiques pour chaque article.
 * Cette fonction est utilisée par Next.js lors du build pour pré‑rendre
 * toutes les pages de blog existantes.
 */
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

/**
 * Définit dynamiquement les métadonnées de la page en fonction de
 * l’article courant.  Si aucune correspondance n’est trouvée, on
 * renvoie un titre générique.
 */
export function generateMetadata({ params }: Params): Metadata {
  const post = posts.find((p) => p.slug === params.slug);
  return {
    title: post ? `${post.title} • Blog` : "Billet de blog",
    description: post?.summary,
  };
}

/**
 * Page détaillée d’un billet de blog.  On recherche l’article par
 * son slug, puis on affiche le titre, la date et le contenu.  Le
 * contenu est stocké sous forme de chaîne de caractères avec des
 * sauts de lignes.  Nous le découpons en paragraphes pour un rendu
 * accessible et lisible.
 */
export default function BlogPostPage({ params }: Params) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return notFound();
  // Formater la date en français.  Nous utilisons toLocaleDateString
  // directement pour éviter d’importer des dépendances supplémentaires.
  const formattedDate = new Date(post.date).toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  // Découper le contenu en paragraphes.  On filtre les lignes vides.
  const paragraphs = post.content.trim().split(/\n\s*\n/).filter(Boolean);
  return (
    <main className="container py-16">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-playfair font-bold text-white">
          {post.title}
        </h1>
        <p className="mt-2 text-sm text-zinc-400 italic">{formattedDate}</p>
        <div className="mt-6 space-y-5 text-zinc-200 leading-relaxed prose prose-invert prose-zinc max-w-none">
          {paragraphs.map((para, idx) => (
            <p key={idx} dangerouslySetInnerHTML={{ __html: para }} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/blog"
            className="inline-block rounded-xl bg-brand-500/60 px-4 py-2 text-white transition hover:bg-brand-500"
          >
            ← Retour au blog
          </Link>
        </div>
      </article>
    </main>
  );
}