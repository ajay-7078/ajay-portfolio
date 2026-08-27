import { blogPosts } from "../data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

export default function Blog() {
  return (
    <section id="blog" className="scroll-mt-20 bg-card py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal variant="zoom">
          <SectionHeading eyebrow="Writing" title="From the Blog" />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, i) => (
            <Reveal key={post.title} delay={(i % 3) * 100} variant="up">
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="view"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl"
              >
                <div className="mb-4 flex items-center justify-between text-xs font-medium uppercase tracking-wider text-accent">
                  <span className="rounded-full bg-accent/10 px-3 py-1">{post.tag}</span>
                  <span className="text-muted">{post.readTime}</span>
                </div>

                <h3 className="mb-2 font-serif text-xl font-semibold leading-snug transition-colors group-hover:text-accent">
                  {post.title}
                </h3>

                <p className="mb-6 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>

                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="text-xs font-medium text-muted">{formatDate(post.date)}</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                    Read more
                    <svg className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                    </svg>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
