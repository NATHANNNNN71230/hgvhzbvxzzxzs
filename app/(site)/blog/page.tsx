import { posts } from "@/lib/data/blog";
import Link from "next/link";

/**
 * Page listant les articles du blog.
 *
 * Chaque billet affiche son titre, la date de publication et un court
 * résumé. Un lien permet d’accéder à la page détaillée du billet.
 */
export default function BlogPage() {
  return (
    <main className="container py-16">
      <h1 className="text-3xl md:text-4xl font-poppins font-bold text-white">
        Blog
      </h1>
      <p className="mt-3 max-w-2xl text-zinc-300">
        Conseils et inspirations pour booster votre présence en ligne.
      </p>
      <div className="mt-10 space-y-8">
        {posts.map((post) => (
          <article key={post.slug} className="group">
            <h2 className="text-2xl md:text-3xl font-poppins font-semibold text-white group-hover:underline">
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              {new Date(post.date).toLocaleDateString("fr-FR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="mt-2 text-zinc-300 max-w-prose">
              {post.summary}
            </p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-3 inline-block text-brand-400 hover:text-brand-300 transition-colors"
            >
              Lire la suite →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}