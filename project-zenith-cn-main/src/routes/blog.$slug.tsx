import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { CtaBand, SiteFooter, SiteHeader } from "@/components/site-layout";
import { getPost, type BlogPost } from "@/lib/blog-posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Article not found | MyVeloGo" }, { name: "robots", content: "noindex" }],
      };
    }
    const { post } = loaderData;
    const title = `${post.title} | MyVeloGo`;
    return {
      meta: [
        { title },
        { name: "description", content: post.description },
        { property: "og:title", content: title },
        { property: "og:description", content: post.description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/blog/${post.slug}` }],
    };
  },
  notFoundComponent: PostNotFound,
  component: BlogPostPage,
});

function PostNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 pt-40 pb-24 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-navy">Article not found</h1>
        <p className="mt-4 text-slate">This article doesn't exist or has been moved.</p>
        <Link to="/blog" className="mt-8 inline-block font-semibold text-navy hover:underline">
          ← Back to the blog
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function BlogPostPage() {
  const { post } = Route.useLoaderData() as { post: BlogPost };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <article className="bg-white pt-32 pb-16 lg:pt-40">
          <div className="mx-auto max-w-3xl px-6">
            <Link to="/blog" className="text-sm font-medium text-slate hover:text-navy">
              ← Back to the blog
            </Link>
            <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-slate">
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              · {post.readingTime}
            </p>
            <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-navy sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate">{post.description}</p>

            <div className="mt-12 space-y-8">
              {post.body.map((block, i) => (
                <section key={i}>
                  {block.heading && (
                    <h2 className="text-xl font-semibold tracking-tight text-navy">
                      {block.heading}
                    </h2>
                  )}
                  <div className="mt-3 space-y-4">
                    {block.paragraphs.map((p, j) => (
                      <p key={j} className="leading-relaxed text-slate">
                        {p}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>
        <CtaBand />
      </main>
      <SiteFooter />
    </div>
  );
}
