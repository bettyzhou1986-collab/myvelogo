import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site-layout";
import { blogPosts } from "@/lib/blog-posts";

const TITLE = "China Manufacturing & Sourcing Blog | MyVeloGo";
const DESCRIPTION =
  "Practical articles on China sourcing, manufacturing project management, tooling development and factory inspection, written from inside Zhejiang plants.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogIndexPage,
});

function BlogIndexPage() {
  return (
    <PageShell
      eyebrow="Blog"
      title="Notes from the Factory Floor in Zhejiang"
      intro="Field-tested guidance on sourcing, project management, tooling and inspection for buyers manufacturing mechanical and leisure-vehicle products in China."
    >
      <Section title="Latest articles">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="flex h-full flex-col rounded-lg border border-border bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-slate">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}{" "}
                · {post.readingTime}
              </p>
              <h2 className="mt-3 text-xl font-semibold tracking-tight text-navy">
                <Link to="/blog/$slug" params={{ slug: post.slug }}>
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 leading-relaxed text-slate">{post.description}</p>
              <Link
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="mt-6 text-sm font-semibold text-navy hover:underline"
              >
                Read article →
              </Link>
            </article>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
