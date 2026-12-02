// Shared call-to-action styles so every button on the site has the same depth and shape.
const base =
  "btn-depth inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-semibold uppercase tracking-wide focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/60 [&_svg]:size-5 [&_svg]:shrink-0";

export const btnPrimary = `${base} bg-primary text-primary-foreground`;
export const btnAccent = `${base} bg-accent text-accent-foreground`;
export const btnLight = `${base} bg-card text-primary`;
