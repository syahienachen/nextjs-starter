import type { ReactNode } from "react";

type FeatureCardProps = {
  title: string;
  description: string;
  icon?: ReactNode;
};

export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <article className="border-foreground/10 hover:border-foreground/25 rounded-2xl border p-6 transition-colors">
      {icon ? (
        <div className="mb-4 text-2xl" aria-hidden="true">
          {icon}
        </div>
      ) : null}
      <h3 className="text-base font-semibold">{title}</h3>
      <p className="text-foreground/70 mt-2 text-sm leading-6">{description}</p>
    </article>
  );
}
