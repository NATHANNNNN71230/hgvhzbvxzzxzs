"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

/**
 * ChatWidget offre un assistant simple et discret dans le coin
 * inférieur droit de la page.  Il permet aux visiteurs de poser des
 * questions rapides et de recevoir une réponse automatique basée sur
 * quelques mots‑clés.  Cette approche montre comment mettre en place
 * des micro‑interactions sans dépendre d’un service externe.
 */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{
    from: "bot" | "user";
    text: string;
  }[]>([
    { from: "bot", text: "Bonjour ! Comment puis‑je vous aider ?" },
  ]);
  const [input, setInput] = useState("");

  /**
   * Génère une réponse simple en fonction de la requête de l’utilisateur.
   * Pour un véritable chatbot, on pourrait intégrer un back‑end ou une
   * API d’IA, mais ici nous restons hors ligne avec un système basique.
   */
  function generateResponse(query: string): string {
    const lower = query.toLowerCase();
    if (lower.includes("tarif") || lower.includes("prix") || lower.includes("budget")) {
      return "Nos tarifs varient selon vos besoins. Envoyez‑nous un message via le formulaire pour obtenir un devis personnalisé.";
    }
    if (lower.includes("service") || lower.includes("offre") || lower.includes("prestation")) {
      return "Nous proposons des sites vitrine, e‑commerce, branding, marketing et production visuelle. Que recherchez‑vous ?";
    }
    if (lower.includes("bonjour") || lower.includes("salut")) {
      return "Bonjour ! 👋 Comment puis‑je vous aider aujourd’hui ?";
    }
    if (lower.includes("contact") || lower.includes("email") || lower.includes("téléphone")) {
      return "Vous pouvez nous écrire à contact@wave-agency.fr ou utiliser le formulaire de contact présent sur le site.";
    }
    return "Merci pour votre message ! Je transmets votre demande à notre équipe. Vous recevrez une réponse très bientôt.";
  }

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed) return;
    // Ajoute le message de l’utilisateur
    setMessages((prev) => [...prev, { from: "user", text: trimmed }]);
    // Génère la réponse après un court délai pour plus de réalisme
    const reply = generateResponse(trimmed);
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "bot", text: reply }]);
    }, 700);
    setInput("");
  }

  return (
    <>
      {/* Bouton flottant qui ouvre et ferme le chat */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg transition-colors hover:bg-brand-600"
        aria-label={open ? "Fermer le chat" : "Ouvrir le chat"}
      >
        <MessageCircle className="h-6 w-6" />
      </button>
      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-80 max-w-[90vw] rounded-2xl border border-white/10 bg-black/80 backdrop-blur-md p-4 shadow-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="font-semibold text-white">Assistant</span>
            <button
              onClick={() => setOpen(false)}
              className="text-zinc-400 hover:text-white"
              aria-label="Fermer le chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {/* Zone d’affichage des messages */}
          <div className="h-56 overflow-y-auto space-y-2 p-1 text-sm">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`rounded-xl px-3 py-2 max-w-[70%] ${
                    msg.from === "user"
                      ? "bg-brand-500/70 text-white"
                      : "bg-white/[0.08] text-zinc-200"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
          {/* Saisie du message */}
          <div className="mt-2 flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="flex-1 rounded-lg bg-white/[0.08] px-3 py-2 text-white placeholder-zinc-400 outline-none"
              placeholder="Écrivez votre message…"
            />
            <button
              onClick={handleSend}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white transition-colors hover:bg-brand-600"
              aria-label="Envoyer le message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}