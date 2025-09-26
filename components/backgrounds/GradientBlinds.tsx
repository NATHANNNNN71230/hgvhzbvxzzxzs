"use client";

/**
 * GradientBlindsBg renders a full‑screen image background using the
 * gradient blinds artwork from the public/backgrounds directory. It
 * stays fixed behind the content and fades gently via an opacity
 * layer.  Using Tailwind classes for pointer events and absolute
 * positioning ensures it does not interfere with user interaction.
 */
export default function GradientBlindsBg({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={
        "pointer-events-none absolute inset-0 overflow-hidden" +
        (className ? ` ${className}` : "")
      }
    >
      {/* The background image uses cover and center to fill the entire area. A low
          opacity and subtle blur give a soft, futuristic feel without
          distracting from foreground content. */}
      <div
        className="h-full w-full bg-cover bg-center opacity-60 [background-image:url('/backgrounds/gradient-blinds.png')]"
        style={{ filter: "blur(2px)" }}
      />
    </div>
  );
}