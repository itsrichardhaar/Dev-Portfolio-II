// app/projects/[slug]/page.tsx
//
// One template for every project. Projects with a `caseStudy` in data/projects.ts get the
// extended layout (feature sections, screenshots, prev/next); everything else gets the
// simple page. Draft case studies only render in development.
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { featuredProjects, getProject, projects, type Project, type ProjectImage } from "@/data/projects";
import TagList from "@/components/TagList";

type Props = { params: Promise<{ slug: string }> };

// Only slugs from data/projects.ts exist; anything else is a static 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };

  return {
    title: p.title,
    alternates: { canonical: `/projects/${p.slug}` },
    description: p.summary,
    openGraph: {
      title: p.title,
      description: p.summary,
      // A page-level openGraph replaces the inherited one, so fall back to the site card explicitly.
      images: p.images?.length
        ? [{ url: p.images[0].src, width: p.images[0].width, height: p.images[0].height }]
        : [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
  };
}

function showCaseStudy(p: Project) {
  return !!p.caseStudy && (!p.caseStudy.draft || process.env.NODE_ENV !== "production");
}

function Figure({ img, sizes, preload = false }: { img: ProjectImage; sizes: string; preload?: boolean }) {
  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-neutral-800">
        <Image
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes={sizes}
          preload={preload}
          className="h-auto w-full"
        />
      </div>
      {img.caption ? (
        <figcaption className="mt-2 text-sm text-neutral-500">{img.caption}</figcaption>
      ) : null}
    </figure>
  );
}

const buttonClass =
  "rounded-md border border-neutral-700 px-3 py-1.5 text-sm hover:bg-neutral-900 transition-colors";

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const extended = showCaseStudy(p);
  const cs = extended ? p.caseStudy : undefined;
  const meta = [p.year, p.madeAt, cs?.role].filter(Boolean);

  // Prev/next cycles through featured projects, in home-page order.
  const ring = featuredProjects();
  const idx = ring.findIndex((f) => f.slug === p.slug);
  const prev = extended && idx >= 0 && ring.length > 1 ? ring[(idx - 1 + ring.length) % ring.length] : null;
  const next = extended && idx >= 0 && ring.length > 1 ? ring[(idx + 1) % ring.length] : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <nav className="flex items-center justify-between text-sm">
        <Link href="/" className="link-underline text-neutral-400">
          ← Back to home
        </Link>
        <Link href="/archive" className="link-underline text-neutral-400">
          Project archive
        </Link>
      </nav>

      {cs?.draft ? (
        <p className="mt-6 rounded-md border border-dashed border-amber-500/50 px-3 py-2 text-sm text-amber-300">
          Draft case study — visible in development only. Remove <code>draft: true</code> in
          data/projects.ts to publish.
        </p>
      ) : null}

      <header className="mt-8">
        <h1 className="text-heading text-4xl font-bold tracking-tight">{p.title}</h1>
        {meta.length ? (
          <p className="mt-2 text-sm text-neutral-500">{meta.join(" • ")}</p>
        ) : null}
        {p.summary ? <p className="mt-4 leading-7 text-copy">{p.summary}</p> : null}
        <TagList tags={p.builtWith} className="mt-4" />
        {extended && p.link ? (
          <a
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline mt-5 text-sm font-medium text-white"
          >
            Visit project ↗
          </a>
        ) : null}
      </header>

      {p.images?.length ? (
        <div className="mt-8 grid gap-4">
          {p.images.map((img, i) => (
            <Figure key={img.src} img={img} sizes="(min-width: 768px) 768px, 100vw" preload={i === 0} />
          ))}
        </div>
      ) : null}

      {cs?.sections.map((section) => (
        <section key={section.heading} className="mt-14">
          <h2 className="text-heading text-2xl font-bold tracking-tight">{section.heading}</h2>

          {section.body.length ? (
            <div className="prose mt-4 space-y-4">
              {section.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          ) : cs.draft ? (
            <p className="mt-4 rounded-md border border-dashed border-neutral-700 px-3 py-6 text-center text-sm text-neutral-500">
              TODO: add copy for this section
            </p>
          ) : null}

          {section.images?.length ? (
            <div className={`mt-6 grid gap-4 ${section.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
              {section.images.map((img) => (
                <Figure
                  key={img.src}
                  img={img}
                  sizes={section.images!.length > 1 ? "(min-width: 768px) 384px, 100vw" : "(min-width: 768px) 768px, 100vw"}
                />
              ))}
            </div>
          ) : null}
        </section>
      ))}

      <footer className="mt-14 border-t border-neutral-800 pt-8">
        {prev && next ? (
          <div className="mb-8 flex justify-between gap-4 text-sm">
            <Link href={`/projects/${prev.slug}`} className="block">
              <span className="block text-neutral-500">← Previous</span>
              <span className="link-underline mt-1 font-medium text-white">{prev.title}</span>
            </Link>
            <Link href={`/projects/${next.slug}`} className="block text-right">
              <span className="block text-neutral-500">Next →</span>
              <span className="link-underline mt-1 font-medium text-white">{next.title}</span>
            </Link>
          </div>
        ) : null}
        <div className="flex gap-4">
          {p.link ? (
            <a className={buttonClass} href={p.link} target="_blank" rel="noopener noreferrer">
              Visit project ↗
            </a>
          ) : null}
          <Link className={buttonClass} href="/archive">
            View archive
          </Link>
        </div>
      </footer>
    </div>
  );
}
