import { Heart } from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  text,
  onDark = false,
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: string;
  text?: string;
  onDark?: boolean;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className={cn("font-script text-2xl", onDark ? "text-gold" : "text-accent")}>{eyebrow}</p>
      <Tag
        className={cn(
          "mt-1 text-3xl font-semibold sm:text-4xl",
          onDark ? "text-forest-foreground" : "text-primary",
        )}
      >
        {title}
      </Tag>
      <div className="mx-auto mt-4 flex items-center justify-center gap-3" aria-hidden="true">
        <span className="gold-line w-16" />
        <Heart className="size-4 text-accent" />
        <span className="gold-line w-16" />
      </div>
      {text ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed",
            onDark ? "text-forest-foreground/85" : "text-muted-foreground",
          )}
        >
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}
