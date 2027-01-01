import { ButtonLink } from "@/components/button";
import { FeatureCard } from "@/components/feature-card";
import { siteConfig } from "@/config/site";
import { features } from "@/lib/features";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-6 py-20 sm:py-28">
      <section className="flex flex-col items-center text-center">
        <span className="border-foreground/15 text-foreground/70 rounded-full border px-3 py-1 text-xs font-medium">
          Open source starter template
        </span>
        <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          Ship your next Next.js app with a solid foundation
        </h1>
        <p className="text-foreground/70 mt-6 max-w-2xl text-lg leading-8 text-pretty">
          {siteConfig.description}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={siteConfig.links.template} size="lg">
            Use this template
          </ButtonLink>
          <ButtonLink
            href={siteConfig.links.github}
            variant="secondary"
            size="lg"
          >
            View on GitHub
          </ButtonLink>
        </div>
      </section>

      <section aria-labelledby="features-heading" className="mt-24">
        <h2 id="features-heading" className="sr-only">
          Features
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title}>
              <FeatureCard {...feature} />
            </li>
          ))}
        </ul>
      </section>

      <footer className="text-foreground/60 mt-24 text-center text-sm">
        Built by{" "}
        <a
          href={siteConfig.author.url}
          className="font-medium underline-offset-4 hover:underline"
        >
          {siteConfig.author.name}
        </a>
      </footer>
    </main>
  );
}
